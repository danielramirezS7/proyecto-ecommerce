const CheckoutController = {
  confirmarPedido: ({ email, address, paymentMethod, cart }) => {
    if (!email || !address || !paymentMethod) {
      return { status: 'error', message: 'Debe completar todos los datos de pago y envío.' };
    }

    if (!Array.isArray(cart) || cart.length === 0) {
      return { status: 'error', message: 'El carrito está vacío.' };
    }

    const orderNumber = `ORD-${Date.now()}`;
    return {
      status: 'success',
      orderNumber,
      message: 'Pedido confirmado correctamente.',
      checkout: {
        email,
        address,
        paymentMethod,
        cart,
        total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
      }
    };
  }
};

module.exports = CheckoutController;
