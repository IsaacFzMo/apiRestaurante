const API = "http://localhost:3000";

let TOKEN = "";


// CAMBIAR PESTAÑAS
function mostrarSeccion(seccion) {
    if (seccion === "productos" && TOKEN === "") {

        alert("Debe iniciar sesión primero");

        return;
    }

    document.getElementById("login").style.display = "none";

    document.getElementById("registro").style.display = "none";

    document.getElementById("productos").style.display = "none";


    document.getElementById(seccion).style.display = "block";
}

// LOGIN
async function login() {

    const email = document.getElementById("loginEmail").value;

    const password = document.getElementById("loginPassword").value;


    const res = await fetch(`${API}/auth/login`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            email,
            password
        })

    });

    const data = await res.json();


    // LOGIN CORRECTO
    if (data.token) {

        TOKEN = data.token;

        alert("Inicio de sesión exitoso");

        mostrarSeccion("productos");

        cargarProductos();

    }

    // NO EXISTE USUARIO
    else {

        alert("Usuario no encontrado. Debe registrarse.");

        mostrarSeccion("registro");

    }

}

// REGISTRO
async function registrar() {

    const email = document.getElementById("registroEmail").value;

    const password = document.getElementById("registroPassword").value;


    const res = await fetch(`${API}/auth/registro`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            email,
            password
        })

    });


    const data = await res.json();

    alert(data.mensaje);

    mostrarSeccion("login");

}

// CARGAR PRODUCTOS
async function cargarProductos() {

    const res = await fetch(`${API}/productos`);

    const data = await res.json();

    const tabla = document.getElementById("tablaProductos");

    tabla.innerHTML = "";


    data.forEach(producto => {

        tabla.innerHTML += `

        <tr>

            <td>${producto.id_productos}</td>

            <td>${producto.nombre}</td>

            <td>${producto.precio}</td>

            <td>${producto.cantidad}</td>

            <td>${producto.id_categorias}</td>

            <td>

                <button 
                    class="btn btn-danger btn-sm"
                    onclick="eliminarProducto(${producto.id_productos})"
                >
                    Eliminar
                </button>

            </td>

        </tr>

        `;
    });

}

// CREAR PRODUCTO
async function crearProducto() {

    const nombre = document.getElementById("nombreProducto").value;

    const precio = document.getElementById("precioProducto").value;

    const cantidad = document.getElementById("cantidadProducto").value;

    const id_categorias = document.getElementById("categoriaProducto").value;


    await fetch(`${API}/productos`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${TOKEN}`
        },

        body: JSON.stringify({
            nombre,
            precio,
            cantidad,
            id_categorias
        })

    });


    cargarProductos();

}

// ELIMINAR PRODUCTO
async function eliminarProducto(id) {

    await fetch(`${API}/productos/${id}`, {

        method: "DELETE",

        headers: {
            "Authorization": `Bearer ${TOKEN}`
        }

    });


    cargarProductos();

}