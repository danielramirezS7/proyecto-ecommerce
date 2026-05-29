const cart = [];

function formatMoney(value) {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(value);
}

async function fetchJson(url, options) {
  const response = await fetch(url, options);
  return response.json();
}

async function loadCatalog() {
  const productList = document.getElementById('product-list');
  if (!productList) return;

  const products = await fetchJson('/api/products');
  productList.innerHTML = products.map(product => `
    <article class="product-card">
      <h3>${product.name}</h3>
      <p>Categoría: ${product.category}</p>
      <p>Precio: ${formatMoney(product.price)}</p>
      <button type="button" data-id="${product.id}">Agregar al carrito</button>
    </article>
  `).join('');

  productList.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', async () => {
      const productId = button.dataset.id;
      await addToCart(productId, 1);
      renderCart();
    });
  });
}

async function addToCart(productId, quantity) {
  await fetchJson('/api/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, quantity })
  });
}

async function renderCart() {
  const cartContainer = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');
  if (!cartContainer || !cartTotal) return;

  const data = await fetchJson('/api/cart');
  if (!data.cart.length) {
    cartContainer.innerHTML = '<p>El carrito está vacío.</p>';
    cartTotal.textContent = formatMoney(0);
    return;
  }

  cartContainer.innerHTML = data.cart.map(item => `
    <div class="cart-item">
      <span>${item.name} x ${item.quantity}</span>
      <span>${formatMoney(item.price * item.quantity)}</span>
      <button type="button" data-id="${item.id}" class="remove-item">Eliminar</button>
    </div>
  `).join('');
  cartTotal.textContent = formatMoney(data.total);

  cartContainer.querySelectorAll('.remove-item').forEach(button => {
    button.addEventListener('click', async () => {
      await fetchJson(`/api/cart/${button.dataset.id}`, { method: 'DELETE' });
      renderCart();
    });
  });
}

async function handleLogin() {
  const loginForm = document.getElementById('login-form');
  if (!loginForm) return;

  loginForm.addEventListener('submit', async event => {
    event.preventDefault();
    const email = loginForm.querySelector('[name="email"]').value;
    const password = loginForm.querySelector('[name="password"]').value;

    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const result = await response.json();
    const status = document.getElementById('login-status');
    if (response.ok) {
      status.textContent = `Bienvenido, ${result.user.name}`;
      status.className = 'status success';
      loginForm.reset();
    } else {
      status.textContent = result.message;
      status.className = 'status error';
    }
  });
}

async function handleCheckout() {
  const checkoutForm = document.getElementById('checkout-form');
  if (!checkoutForm) return;

  checkoutForm.addEventListener('submit', async event => {
    event.preventDefault();
    const email = checkoutForm.querySelector('[name="email"]').value;
    const address = checkoutForm.querySelector('[name="address"]').value;
    const paymentMethod = checkoutForm.querySelector('[name="paymentMethod"]').value;

    const result = await fetchJson('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, address, paymentMethod })
    });

    const message = document.getElementById('checkout-status');
    if (result.status === 'success') {
      message.textContent = `Pedido confirmado: ${result.orderNumber}`;
      message.className = 'status success';
      checkoutForm.reset();
      renderCart();
    } else {
      message.textContent = result.message;
      message.className = 'status error';
    }
  });
}

function initPage() {
  loadCatalog();
  renderCart();
  handleLogin();
  handleCheckout();
}

window.addEventListener('DOMContentLoaded', initPage);
