export const Basket = () => {
  const basket = document.createElement('div');
  basket.classList.add('basket');
  basket.innerHTML = ` <img src="assets/images/basket-shopping-solid-full.svg" alt="basket" class="basket__icon">`;
  return basket;
}

