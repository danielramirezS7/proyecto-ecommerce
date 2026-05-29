class Product {
  constructor(id, name, price, category, stock = 0) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
    this.stock = stock;
  }
}

const products = [
  new Product(1, 'Laptop', 1000, 'Tech', 10),
  new Product(2, 'Mouse', 20, 'Tech', 50),
  new Product(3, 'Mochila', 45, 'Accesorios', 25)
];

exports.getAllProducts = () => products;

exports.getProductById = id => products.find(product => product.id === id);

exports.Product = Product;
