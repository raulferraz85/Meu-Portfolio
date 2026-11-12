export interface ProjectReturnState {
  projectReturn: { id: string; y: number }
}

/** Accept a saved position only for the project that is being returned to. */
export function readProjectReturn(state: unknown, id: string): ProjectReturnState | undefined {
  if (!state || typeof state !== 'object' || !('projectReturn' in state)) return
  const position = state.projectReturn
  if (!position || typeof position !== 'object' || !('id' in position) || !('y' in position)) return
  if (position.id !== id || typeof position.y !== 'number' || !Number.isFinite(position.y) || position.y < 0) return
  return { projectReturn: { id, y: position.y } }
}
