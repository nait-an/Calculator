"use strict";

const buttons = document.querySelector(".buttons");
const display = document.querySelector(".display");

buttons.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn");
  console.log(btn.textContent);
  if (!btn) return;

  const value = btn.textContent;

  if (btn.textContent === "C") {
    display.value = "";
  } else if (btn.textContent === "⟵") {
    display.value = display.value.slice(0, -1);
  } else if (btn.textContent === "=") {
    display.value = eval(display.value);
  } else {
    display.value += value;
  }
});
