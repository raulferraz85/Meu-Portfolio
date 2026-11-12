import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { Euler, Quaternion, Texture } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { createAvatarMotion } from '../src/lib/avatarMotion.ts'
import { createAvatarRig } from '../src/lib/avatarRig.ts'
import { AVATAR_CONFIG } from '../src/lib/avatarConfig.ts'
import { createAvatarModel } from '../src/lib/avatarModel.ts'

const bytes = await readFile(new URL(`../public${AVATAR_CONFIG.previousModelUrl}`, import.meta.url))
// Use the real GLTF parser/skin/morph binding. Only image decoding needs a browser.
const loader = new GLTFLoader().register(() => ({
  name: 'test_image_decode',
  loadTexture: () => Promise.resolve(new Texture()),
}))
const { scene } = await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '')

test('optimized active GLB preserves the rig and facial targets without the static HD duplicate', async () => {
  const activeBytes = await readFile(new URL(`../public${AVATAR_CONFIG.modelUrl}`, import.meta.url))
  const active = await loader.parseAsync(activeBytes.buffer.slice(activeBytes.byteOffset, activeBytes.byteOffset + activeBytes.byteLength), '')
  const model = createAvatarModel(active.scene, AVATAR_CONFIG.mouthAnimation)
  assert.equal(model.rig.rigged, true)
  assert.equal(model.rig.faces.length, 2)
  assert.equal(model.object.getObjectByName('Face_HD'), undefined)
  assert.equal(active.scene.getObjectByName('Face_HD'), undefined, 'HD geometry is also excluded from the download')
  assert.equal(model.object.getObjectByName('Eye_L'), undefined)
  assert.equal(model.object.getObjectByName('Eye_R'), undefined)
  assert.ok(Number.isFinite(model.scale) && model.scale > 0)
  const motion = createAvatarMotion()
  motion.morphs = { piscar: 1, respirar: 0.7, boca_sopro: 1, bochechas: 1, narinas: 0.3 }
  model.rig.apply(motion)
  for (const face of model.rig.faces) {
    for (const name of ['boca_sopro', 'bochechas']) assert.equal(face.morphTargetInfluences![face.morphTargetDictionary![name]], 0)
    assert.equal(face.morphTargetInfluences![face.morphTargetDictionary!.piscar], 1)
    assert.equal(face.morphTargetInfluences![face.morphTargetDictionary!.respirar], 0.7)
  }
  for (const face of createAvatarRig(active.scene).faces) assert.ok(face.morphTargetInfluences!.every((value) => value === 0), 'cached source remains neutral')
})

test('previous GLB remains identical to the supplied Blender export with both facial primitives', async () => {
  const source = await readFile(new URL('../src/components/home/personagem.glb', import.meta.url))
  assert.deepEqual(bytes, source)
  const rig = createAvatarRig(clone(scene))
  assert.equal(rig.rigged, true)
  assert.equal(rig.faces.length, 2)
  for (const face of rig.faces) {
    for (const name of ['piscar', 'respirar', 'boca_sopro', 'bochechas', 'narinas']) {
      assert.equal(typeof face.morphTargetDictionary?.[name], 'number')
    }
  }
})

test('all five morphs reach skin and mouth interior, leaving cached GLTF neutral', () => {
  const rig = createAvatarRig(clone(scene))
  const motion = createAvatarMotion()
  motion.morphs = { piscar: 1, respirar: 0.78, boca_sopro: 0.8, bochechas: 0.2, narinas: 0.4 }
  rig.apply(motion)
  for (const face of rig.faces) {
    for (const [name, weight] of Object.entries(motion.morphs)) {
      assert.equal(face.morphTargetInfluences![face.morphTargetDictionary![name]], weight)
    }
  }
  for (const face of createAvatarRig(scene).faces) assert.ok(face.morphTargetInfluences!.every((value) => value === 0))
})

test('real Head and eye rest quaternions survive repeated animation and neutral return', () => {
  const object = clone(scene)
  const rig = createAvatarRig(object)
  const names = ['Spine', 'Neck', 'Head', 'Eye_L', 'Eye_R']
  const rest = names.map((name) => object.getObjectByName(name)!.quaternion.clone())
  assert.ok(rest[2].angleTo(new Quaternion()) > 0.01)
  assert.ok(rest[3].angleTo(new Quaternion()) > 0.01)
  const motion = createAvatarMotion()
  motion.pitch = -0.2
  motion.yaw = 0.4
  motion.eyePitch = -0.1
  motion.eyeYaw = 0.15
  for (let frame = 0; frame < 600; frame++) rig.apply(motion)
  const expected = rest[2].clone().multiply(new Quaternion().setFromEuler(new Euler(-0.2 * 0.6, 0.4 * 0.54, 0, 'YXZ')))
  assert.ok(object.getObjectByName('Head')!.quaternion.angleTo(expected) < 1e-6)
  rig.apply(createAvatarMotion())
  names.forEach((name, index) => assert.ok(object.getObjectByName(name)!.quaternion.angleTo(rest[index]) < 1e-6))
})
