export class Product {
  constructor({ id, title, price, description, category, image, rating }) {
    this.id = id;
    this.title = title;
    this.price = price;
    this.description = description;
    this.category = category;
    this.image = image;
    this.rating = rating
      ? {
          rate: rating.rate,
          count: rating.count,
        }
      : null;
    this.sizes = {
      s: 0,
      m: 0,
      l: 0,
      xl: 0,
      xxl: 0,
    };
    this.quantity = Math.ceil(Math.random() * 10);
    if (this.description != "electronics") this.#distributeQuantity();
  }
  #distributeQuantity() {
    let keys = Object.keys(this.sizes);

    for (let i = 0; i < this.quantity; i++) {
      let randKey = keys[Math.floor(Math.random() * keys.length)];
      this.sizes[randKey]++;
    }
  }

}
Product.filterProducts=function(filterObj, products) {
    return products.filter((product) => {
      return Object.keys(filterObj).every((key) => {
        if (key === "price") {
          // handle price range separately
          let { start, end } = filterObj.price;
          return product.price >= start && product.price <= end;
        }
        // handle array-type filters (sizes, colors, etc.)
        return product[key]?.some((val) => filterObj[key].includes(val));
      });
    });
  }
Product.getFilterObject = function () {
  let filterObj = {};

  // Sizes
  const sizes = ["S", "M", "L", "XL", "XXL"];
  const sizeChecks = sizes.map((element) =>
    document.getElementById(`size${element}`)
  );

  filterObj.sizes = Array.from(sizeChecks)
    .filter((chk) => chk.checked)
    .map((chk) => chk.value);

  console.log(filterObj);

  //  Categories
  let catChecks = document.querySelectorAll(
    'input[type="checkbox"][id^="cat"]'
  );

  filterObj.categories = Array.from(catChecks)
    .filter((chk) => chk.checked)
    .map((chk) => chk.value);

  // Price (two inputs inside .from-to-price)
  let priceInputs = document.querySelectorAll(".from-to-price input");
  let start = priceInputs[0].value ? parseFloat(priceInputs[0].value) : 0;
  let end = priceInputs[1].value ? parseFloat(priceInputs[1].value) : Infinity;
  filterObj.price = { start, end };

  return filterObj;
};
