export class FakeAPI {

  async getProducts(url="") {
    try {
      let response = await fetch(url);
      let data = await response.json();
      return data;
    } catch (err) {
      if(!this.again)
      {
        this.getProducts(url)
        this.again=true
      }
      else{
        console.log(err.message);
      }
    }
  }
}

