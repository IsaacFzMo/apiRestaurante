async function register() {

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {

        const response = await fetch('http://localhost:3000/auth/registro', {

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

        }else{

            alert(data.error);

        }

    } catch (error) {

        console.log(error);

        alert('Error al registrarse');

    }

}