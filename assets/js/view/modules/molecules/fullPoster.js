import { Image } from "../atoms/image.js";
import { Button } from "../atoms/button.js";

const formatPrice = new Intl.NumberFormat("da-DK", {
  style: "currency",
  currency: "DKK",
});

export const FullPoster = (poster) => {
  const fullPoster = document.createElement("article");
  fullPoster.classList.add("full-poster");

  const details = document.createElement("div");
  details.classList.add("full-poster__details");

  const name = document.createElement("h1");
  name.textContent = poster.name;

  const description = document.createElement("p");
  description.textContent = new DOMParser()
    .parseFromString(poster.description, "text/html")
    .body.textContent.trim();

  const size = document.createElement("p");
  size.textContent = `Størrelse: ${poster.width} × ${poster.height} cm`;

  const sku = document.createElement("p");
  sku.textContent = `Varenummer (SKU): ${poster.id}`;

  const price = document.createElement("p");
  price.classList.add("full-poster__price");
  price.textContent = `Pris: ${formatPrice.format(Number(poster.price))}`;

  const buttons = document.createElement("div");
  buttons.classList.add("full-poster__buttons");
  buttons.append(Button("basket"), Button("favorite"));

  details.append(name, description, size, sku, price, buttons);

  const image = Image();
  image.src = poster.image;
  image.alt = poster.name;
  image.classList.add("full-poster__image");

  fullPoster.append(details, image);

  return fullPoster;
};