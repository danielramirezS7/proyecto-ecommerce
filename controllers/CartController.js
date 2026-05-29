let cart = [];

exports.addToCart = (product, quantity = 1) => {
  const existingItem = cart.find(item => item.id === product.id);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }

  return cart;
};

exports.removeFromCart = productId => {
  const index = cart.findIndex(item => item.id === productId);
  if (index === -1) {
    return false;
  }

  cart.splice(index, 1);
  return true;
};

exports.getCartItems = () => {
  return cart;
};

exports.calculateTotal = () => {
  return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
};

exports.clearCart = () => {
  cart = [];
};