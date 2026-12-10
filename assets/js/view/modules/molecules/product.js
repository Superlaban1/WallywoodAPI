import { Image } from "../atoms/image.js";
import { Button } from "../atoms/button.js";

const formatPrice = new Intl.NumberFormat("da-DK", {
  style: "currency",
  currency: "DKK",
});

export const Product = (poster) => {
  const product = document.createElement("article");
  product.classList.add("product");

  const image = Image();
  image.src = poster.image;
  image.alt = poster.name;

  const name = document.createElement("h3");
  name.textContent = poster.name;

  const detailsLink = document.createElement("a");
  detailsLink.classList.add("product__details-link");
  detailsLink.href = `#poster/${poster.id}`;
  detailsLink.append(image, name);

  const price = document.createElement("p");
  price.textContent = formatPrice.format(Number(poster.price));

  const actions = document.createElement("div");
  actions.classList.add("product__actions");
  actions.append(Button("basket"), Button("favorite"));

  product.append(detailsLink, price, actions);

  return product;
};
