"use strict";

const depsMap = new Map();
let currentEffect = null;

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
    Object.defineProperty(reactiveObj, key, {
      get() {
        track(reactiveObj, key);
        return value;
      },
      set(newValue) {
        if (newValue !== value) {
          value = newValue;
          trigger(reactiveObj, key);
          renderApp();
        }
      },
    });
  });

  function track(target, key) {
    if (currentEffect) {
      let deps = depsMap.get(target);
      if (!deps) {
        deps = new Map();
        deps.set(target, deps);
      }

      let dep = deps.get(key);
      if (!dep) {
        dep = new Set();
        deps.set(key, dep);
      }

      deps.add();
    }
  }

  function trigger(target, key) {
    console.log(target, key);
  }

  return reactiveObj;
}
