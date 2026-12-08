export function createLazy(factory) {
  let instance = null;

  return function getInstance() {
    if (instance === null) {
      instance = factory();
    }

    return instance;
  };
}
