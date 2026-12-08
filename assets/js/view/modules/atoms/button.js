import { getButtonConfig } from "../../../model/typeButton.js";

export const Button = (type, onClick) => {
  const config = getButtonConfig(type);

  if (typeof onClick !== "function") {
    throw new TypeError("Button requires an onClick function");
  }

  const button = document.createElement("button");

  button.type = "button";
  button.classList.add(config.className);

  if (config.icon) {
    const icon = document.createElement("img");
    icon.src = config.icon.src;
    icon.alt = config.icon.alt;
    icon.classList.add("button__icon");
    button.append(icon);
  }

  button.append(document.createTextNode(config.text));
  button.addEventListener("click", onClick);

  return button;
};