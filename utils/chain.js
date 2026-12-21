export const chain = {};

export function requireChain(...keys) {
  for (const k of keys) {
    if (!chain[k]) {
      throw new Error(`chain.${k} is missing. Run the lifecycle scenarios in order in one worker.`);
    }
  }
}

export function uniqueLetters(base) {
  const letters = Math.random().toString(36).replace(/[^a-z]/g, '').slice(0, 4) || 'abcd';
  return `${base}-${letters}`;
}