const path = require('path');
const express = require('express');
const AuthController = require('./controllers/AuthController');
const CatalogController = require('./controllers/CatalogController');
const CartController = require('./controllers/CartController');
const CheckoutController = require('./controllers/CheckoutController');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use('/static', express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'admin.html'));
});

app.get('/checkout', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'checkout.html'));
});

app.get('/api/products', (req, res) => {
  res.json(CatalogController.getAllProducts());
});

app.get('/api/products/:id', (req, res) => {
  const product = CatalogController.getProductById(Number(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  res.json(product);
});

app.post('/api/login', (req, res) => {
  const result = AuthController.login(req.body);
  if (result.status === 'success') {
    return res.json(result);
  }
  res.status(401).json(result);
});

app.post('/api/cart', (req, res) => {
  const { productId, quantity } = req.body;
  const product = CatalogController.getProductById(Number(productId));
  if (!product) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  const item = CartController.addToCart(product, Number(quantity) || 1);
  res.json({ status: 'success', item, cart: CartController.getCartItems() });
});

app.get('/api/cart', (req, res) => {
  res.json({ cart: CartController.getCartItems(), total: CartController.calculateTotal() });
});

app.delete('/api/cart/:productId', (req, res) => {
  const removed = CartController.removeFromCart(Number(req.params.productId));
  if (!removed) {
    return res.status(404).json({ error: 'Producto no encontrado en el carrito' });
  }
  res.json({ status: 'success', cart: CartController.getCartItems(), total: CartController.calculateTotal() });
});

app.post('/api/checkout', (req, res) => {
  const { email, address, paymentMethod } = req.body;
  const order = CheckoutController.confirmarPedido({ email, address, paymentMethod, cart: CartController.getCartItems() });
  if (order.status === 'error') {
    return res.status(400).json(order);
  }
  CartController.clearCart();
  res.json(order);
});

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
