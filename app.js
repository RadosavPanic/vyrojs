"use strict";

let state = reactive({
  message: "Hello universe!",
});

function renderApp() {
  render("#container", "<h1>${state.message}</h1>");
}

renderApp();

setTimeout(() => {
  state.message = "Hello world!";
}, 1000);
