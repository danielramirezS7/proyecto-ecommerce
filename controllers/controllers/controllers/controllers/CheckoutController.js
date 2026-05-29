// controllers/CheckoutController.js
const CheckoutController = {
    confirmarPedido: () => {
        // Aquí extraes los datos de la vista
        const email = document.getElementById('user_email').value;

        // Lógica de EmailJS
        const templateParams = {
            user_email: email,
            order_number: "ORDEN-999"
        };

        emailjs.send('service_liefvkg', 'template_5uf3unn', templateParams)
            .then(() => {
                alert("Correo enviado correctamente");
            });
    }
};