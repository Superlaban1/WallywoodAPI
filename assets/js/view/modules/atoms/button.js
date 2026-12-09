import { getButtonConfig } from "../../../model/typeButton.js";

export const Button = (type, onClick) => {
  const config = getButtonConfig(type);

  if (onClick !== undefined && typeof onClick !== "function") {
    throw new TypeError("Button onClick must be a function");
  }

  const button = document.createElement("button");

  button.type = "button";
  button.disabled = onClick === undefined;
  button.classList.add(config.className);

  if (config.icon) {
    const icon = document.createElement("img");
    icon.src = config.icon.src;
    icon.alt = config.icon.alt;
    icon.classList.add("button__icon");
    button.append(icon);
  }

  button.append(document.createTextNode(config.text));

  if (onClick) {
    button.addEventListener("click", onClick);
  }

  return button;
};