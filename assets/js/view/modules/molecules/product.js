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

  const price = document.createElement("p");
  price.textContent = formatPrice.format(Number(poster.price));

  product.append(
    image,
    name,
    price,
    Button("basket"),
    Button("favorite"),
  );

  return product;
};
