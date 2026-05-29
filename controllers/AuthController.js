const users = [
  { email: 'user@test.com', password: '1234', name: 'Administrador' }
];

exports.login = ({ email, password }) => {
  if (!email || !password) {
    return { status: 'error', message: 'El correo y la contraseña son obligatorios.' };
  }

  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return { status: 'error', message: 'Credenciales inválidas.' };
  }

  return { status: 'success', user: { name: user.name, email: user.email } };
};

exports.register = ({ name, email, password }) => {
  if (!name || !email || !password) {
    return { status: 'error', message: 'Todos los campos son obligatorios.' };
  }

  const exists = users.some(u => u.email === email);
  if (exists) {
    return { status: 'error', message: 'El usuario ya existe.' };
  }

  users.push({ name, email, password });
  return { status: 'success', user: { name, email } };
};