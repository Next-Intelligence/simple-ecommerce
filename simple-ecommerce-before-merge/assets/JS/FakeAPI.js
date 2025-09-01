export class FakeAPI {
  async getProducts(url = "") {
    try {
      let response = await fetch(url);
      let data = await response.json();
      return data; // هنا ترجع البيانات مباشرة
    } catch (err) {
      if (!this.again) {
        this.again = true;
        return await this.getProducts(url); // ← retry صحيح
      } else {
        console.log(err.message);
        return []; // ← بدل undefined ترجع مصفوفة فارغة
      }
    }
  }
}
