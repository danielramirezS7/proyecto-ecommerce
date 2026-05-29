let cart = [];

exports.addToCart = (product, quantity) => {
    cart.push({ ...product, quantity });
    console.log("Producto agregado al carrito");
};

exports.calculateTotal = () => {
    return cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
};