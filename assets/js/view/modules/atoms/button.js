import { getButtonConfig } from "asserts/js/model/typeButton.js";

export const Button = (type, onClick) => {
  const config = getButtonConfig(type);
  const button = document.createElement("button");

  button.type = "button";
  button.innerHTML = config.text;
  button.classList.add(config.className);
  button.addEventListener("click", onClick);

  return button;
};