/**
 * Minimal observable store.
 * The store owns application state only; it has no DOM or physics knowledge.
 */
export function createState(initialState = {}) {
  let state = structuredClone(initialState);
  const listeners = new Set();

  function get() {
    return state;
  }

  function set(update) {
    const next = typeof update === 'function' ? update(state) : update;

    if (next === state) return state;

    state = {
      ...state,
      ...next,
    };

    for (const listener of listeners) listener(state);
    return state;
  }

  function subscribe(listener, { immediate = false } = {}) {
    if (typeof listener !== 'function') {
      throw new TypeError('state.subscribe(listener): listener must be a function.');
    }

    listeners.add(listener);
    if (immediate) listener(state);

    return () => listeners.delete(listener);
  }

  return Object.freeze({ get, set, subscribe });
}
