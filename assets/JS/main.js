import { FakeAPI } from "./FakeAPI.js";
import { ProductsCards } from "./ProductsCards.js";
import { Events } from "./events.js";
import { Product } from "./product.js";
import { Slider } from "./slider.js";

var onlineProducts;
window.onload = async function () {
  var e = new Events();
  const mySlider = new Slider(".slider-container", true, 3000);
  var api = new FakeAPI();
  onlineProducts = await api.getProducts("https://fakestoreapi.com/products");
  let newCard = new ProductsCards();
  onlineProducts.forEach((element, index, arr) => {
    let product = new Product(element);

    newCard.create(product);
    newCard.addCard();
  });
};

export function returnProductsToBeFiltered() {
  return onlineProducts;
}
