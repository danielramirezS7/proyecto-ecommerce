const products = [
    { id: 1, name: "Laptop", price: 1000, category: "Tech" },
    { id: 2, name: "Mouse", price: 20, category: "Tech" }
];

exports.getAllProducts = () => {
    return products;
};

exports.getProductById = (id) => {
    return products.find(p => p.id === id);
};