import { FakeAPI } from "./FakeAPI.js";
import { ProductsCards } from "./ProductsCards.js";
import { Product } from "./product.js";
import { Events } from "./events.js";
export let onlineProducts;
export let api;
export let newCard;

window.onload = async function () {
  events = new Events();
  api = new FakeAPI();
  onlineProducts = await api.getProducts("https://fakestoreapi.com/products");
  newCard = new ProductsCards();
  onlineProducts.forEach((element, index, arr) => {
    let product = new Product(element);

    newCard.create(product);
    newCard.addCard();
  });
};
