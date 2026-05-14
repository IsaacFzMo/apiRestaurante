const API_URL = 'http://localhost:3000';

if(localStorage.getItem('token')){
    window.location.href = 'productos.html';
}

document.getElementById('loginForm').addEventListener('submit', async (e) => {

    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {

        const response = await fetch(API_URL + '/auth/login', {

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

            localStorage.setItem('token', data.token);

            alert('Login exitoso');

            window.location.href = 'productos.html';

        } else if(response.status === 401){

            alert('Credenciales incorrectas');

        } else {

            alert(data.error || 'Error al iniciar sesión');

        }

    } catch (error) {

        console.error(error);

        alert('Error de conexión con el servidor');

    }

});