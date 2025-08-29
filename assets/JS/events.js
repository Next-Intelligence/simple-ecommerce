import { Product } from "./product";
import { onlineProducts, api, newCard } from "./main";
export class Events {
  constructor() {
    this.filterationContainer =
      document.getElementsByClassName("filter-list")[0];
    this.filterBtn = document.getElementsByClassName("filter-btn")[0];
    this.collapseFilter = document.getElementsByClassName("collapse-filter")[0];
    this.applyFilter = document.getElementById("apply-filter");

    this.#setEvents();
  }

  #showFilterCollabse() {
    this.filterationContainer.classList.toggle("open");
  }

  #setEvents() {
    this.filterBtn.addEventListener("click", () => this.#showFilterCollabse());
    this.collapseFilter.addEventListener("click", () =>
      this.#showFilterCollabse()
    );
    this.applyFilter.addEventListener("click", () => {
      var filterObj = Product.getFilterObject();
      Product.filterProducts(filterObj, onlineProducts).forEach(
        (element, index, arr) => {
          let product = new Product(element);
          newCard.create(product);
          newCard.addCard();
        }
      );
    });
  }
}
