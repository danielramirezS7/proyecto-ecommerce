exports.login = (email, password) => {
    // Simulación de validación
    if(email === "user@test.com" && password === "1234") {
        return { status: "success", user: "Admin" };
    }
    return { status: "error", message: "Credenciales inválidas" };
};