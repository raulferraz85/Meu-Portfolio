import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import console from 'node:console'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import process from 'node:process'

// Lossless removal of the static HD duplicate already excluded by avatarModel.ts.
// No quantization, mesh simplification, image encoding or animation resampling.
const [input, output] = process.argv.slice(2)
assert.ok(input && output, 'Usage: node scripts/optimize-avatar.mjs input.glb output.glb')
assert.notEqual(resolve(input), resolve(output), 'Keep the original export intact')
const source = readFileSync(input)
assert.equal(source.toString('ascii', 0, 4), 'glTF')
assert.equal(source.readUInt32LE(4), 2)
assert.equal(source.readUInt32LE(8), source.length)
const jsonLength = source.readUInt32LE(12)
assert.equal(source.readUInt32LE(16), 0x4e4f534a)
const gltf = JSON.parse(source.subarray(20, 20 + jsonLength).toString('utf8'))
const binOffset = 20 + jsonLength
assert.equal(source.readUInt32LE(binOffset + 4), 0x004e4942)
const binary = source.subarray(binOffset + 8, binOffset + 8 + source.readUInt32LE(binOffset))
assert.equal(gltf.buffers.length, 1)
assert.ok(!gltf.buffers[0].uri)
assert.ok(!gltf.extensionsUsed?.length, 'Inspect extensions before changing their indices')
assert.ok(gltf.nodes.some((node) => node.name === 'Face' && node.skin !== undefined))
const originalMaterials = JSON.stringify(gltf.materials)
const excluded = new Set()
gltf.nodes.forEach((node, index) => {
  if (node.name !== 'Face_HD') return
  assert.equal(node.skin, undefined, 'Only the unrigged working copy can be removed')
  assert.ok(node.mesh !== undefined)
  assert.ok(!node.children?.length)
  excluded.add(index)
  delete node.mesh
  node.name = 'Omitted_Static_HD_Working_Copy'
})
assert.equal(excluded.size, 1)
assert.ok(!gltf.animations?.some((animation) => animation.channels.some((channel) => excluded.has(channel.target.node))))
for (const scene of gltf.scenes) scene.nodes = scene.nodes.filter((index) => !excluded.has(index))
for (const node of gltf.nodes) if (node.children) node.children = node.children.filter((index) => !excluded.has(index))

function prune(items, used) {
  const map = new Map()
  const kept = items.filter((_, index) => {
    if (!used.has(index)) return false
    map.set(index, map.size)
    return true
  })
  const index = (old) => { assert.ok(map.has(old), `Missing reference ${old}`); return map.get(old) }
  return { kept, index }
}
const meshes = prune(gltf.meshes, new Set(gltf.nodes.flatMap((node) => node.mesh === undefined ? [] : [node.mesh])))
for (const node of gltf.nodes) if (node.mesh !== undefined) node.mesh = meshes.index(node.mesh)
gltf.meshes = meshes.kept

const usedAccessors = new Set()
function visitAccessorRefs(map) {
  for (const mesh of gltf.meshes) for (const primitive of mesh.primitives) {
    for (const attributes of [primitive.attributes, ...(primitive.targets ?? [])]) {
      for (const key of Object.keys(attributes)) attributes[key] = map(attributes[key])
    }
    if (primitive.indices !== undefined) primitive.indices = map(primitive.indices)
  }
  for (const skin of gltf.skins ?? []) if (skin.inverseBindMatrices !== undefined) skin.inverseBindMatrices = map(skin.inverseBindMatrices)
  for (const animation of gltf.animations ?? []) for (const sampler of animation.samplers) {
    sampler.input = map(sampler.input)
    sampler.output = map(sampler.output)
  }
}
visitAccessorRefs((index) => { usedAccessors.add(index); return index })
const accessors = prune(gltf.accessors, usedAccessors)
visitAccessorRefs(accessors.index)
gltf.accessors = accessors.kept

const usedViews = new Set()
function visitViewRefs(map) {
  for (const accessor of gltf.accessors) {
    if (accessor.bufferView !== undefined) accessor.bufferView = map(accessor.bufferView)
    if (accessor.sparse) {
      accessor.sparse.indices.bufferView = map(accessor.sparse.indices.bufferView)
      accessor.sparse.values.bufferView = map(accessor.sparse.values.bufferView)
    }
  }
  for (const image of gltf.images ?? []) if (image.bufferView !== undefined) image.bufferView = map(image.bufferView)
}
visitViewRefs((index) => { usedViews.add(index); return index })
const views = prune(gltf.bufferViews, usedViews)
visitViewRefs(views.index)
gltf.bufferViews = views.kept
const originalSlices = gltf.bufferViews.map((view) => {
  assert.equal(view.buffer, 0)
  assert.ok(!view.extensions)
  return binary.subarray(view.byteOffset ?? 0, (view.byteOffset ?? 0) + view.byteLength)
})
const align = (value) => (value + 3) & ~3
let length = 0
gltf.bufferViews.forEach((view) => { view.byteOffset = length; length = align(length + view.byteLength) })
const packed = Buffer.alloc(length)
originalSlices.forEach((bytes, index) => {
  const view = gltf.bufferViews[index]
  bytes.copy(packed, view.byteOffset)
  assert.deepEqual(packed.subarray(view.byteOffset, view.byteOffset + view.byteLength), bytes)
})
gltf.buffers[0].byteLength = packed.length
assert.equal(JSON.stringify(gltf.materials), originalMaterials)
const json = Buffer.from(JSON.stringify(gltf))
const jsonPadded = Buffer.alloc(align(json.length), 0x20)
json.copy(jsonPadded)
const result = Buffer.alloc(12 + 8 + jsonPadded.length + 8 + packed.length)
result.write('glTF', 0, 'ascii')
result.writeUInt32LE(2, 4)
result.writeUInt32LE(result.length, 8)
result.writeUInt32LE(jsonPadded.length, 12)
result.writeUInt32LE(0x4e4f534a, 16)
jsonPadded.copy(result, 20)
const chunk = 20 + jsonPadded.length
result.writeUInt32LE(packed.length, chunk)
result.writeUInt32LE(0x004e4942, chunk + 4)
packed.copy(result, chunk + 8)
assert.ok(result.length < 100 * 1024 * 1024, 'Output must fit the GitHub file limit')
writeFileSync(output, result)
console.log(JSON.stringify({ inputBytes: source.length, outputBytes: result.length, meshes: gltf.meshes.length, preservedBufferViews: gltf.bufferViews.length }))
