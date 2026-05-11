console.log("login.js conectado");

async function login() {

    console.log("Botón funcionando");

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {

        const response = await fetch('http://localhost:3000/auth/login', {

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

        }else{

            alert(data.error);

        }

    } catch (error) {

        console.log(error);

        alert('Error al iniciar sesión');

    }

}