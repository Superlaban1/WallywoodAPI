export const Basket = () => {
  const basket = document.createElement('div');
  basket.classList.add('basket');

  const image = document.createElement('img');
  image.src = 'assets/img/basket-shopping-solid-full.svg';
  image.alt = 'basket';
  image.classList.add('basket__icon');

  basket.append(image);
  return basket;
}

