const API_URL = 'http://localhost:3000';

document.getElementById('registerForm').addEventListener('submit', async (e) => {

    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if(password !== confirmPassword){

        alert('Las contraseñas no coinciden');

        return;
    }

    try {

        const response = await fetch(API_URL + '/auth/registro', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                email,
                password
            })

        });

        const data = await response.json();

        if(response.ok){

            alert('Usuario registrado correctamente');

            window.location.href = 'login.html';

        } else {

            alert(data.error || 'Error al registrarse');

        }

    } catch (error) {

        console.error(error);

        alert('Error de conexión con el servidor');

    }

});