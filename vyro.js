"use strict";

function render(element, content) {
  const app = document.querySelector(element);
  if (app !== null) {
    app.innerHTML = content;
  }
}

function reactive(obj) {
  const keys = Object.keys(obj);

  const reactiveObj = {};

  keys.forEach((key) => {
    let value = obj[key];
    Object.defineProperty(reactiveObj, keys, {
      get() {
        return value;
      },
      set(newValue) {
        value = newValue;
        renderApp();
      },
    });
  });

  return reactiveObj;
}
