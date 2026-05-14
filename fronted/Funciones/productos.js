const API_URL = 'http://localhost:3000';

const tabla = document.getElementById('tablaProductos');
const selectCategoria = document.getElementById('categoria');

const token = localStorage.getItem('token');

if (!token) {
    window.location.href = 'login.html';
}

document.addEventListener('DOMContentLoaded', () => {
    cargarProductos();
    cargarCategorias();
});

async function cargarProductos() {

    try {

        const response = await fetch(API_URL + '/productos');

        const data = await response.json();

        tabla.innerHTML = '';

        data.forEach(producto => {

            tabla.innerHTML += `
                <tr>
                    <td>${producto.id_productos}</td>
                    <td>${producto.nombre}</td>
                    <td>₡${producto.precio}</td>
                    <td>${producto.cantidad}</td>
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

    } catch (error) {

        console.error(error);

    }
}

async function cargarCategorias() {

    try {

        const response = await fetch(API_URL + '/categorias');

        const data = await response.json();

        selectCategoria.innerHTML = `
            <option value="">
                Seleccione una categoría
            </option>
        `;

        data.forEach(categoria => {

            selectCategoria.innerHTML += `
                <option value="${categoria.id_categorias}">
                    ${categoria.nombre}
                </option>
            `;
        });

    } catch (error) {

        console.error(error);

    }
}

async function crearProducto() {

    const nombre = document.getElementById('nombre').value;
    const precio = document.getElementById('precio').value;
    const cantidad = document.getElementById('cantidad').value;
    const categoria = document.getElementById('categoria').value;

    if (!nombre || !precio || !cantidad || !categoria) {
        alert('Complete todos los campos');
        return;
    }

    try {

        const response = await fetch(API_URL + '/productos', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            },

            body: JSON.stringify({
                nombre,
                precio,
                cantidad,
                id_categorias: categoria
            })

        });

        const data = await response.json();

        if (response.ok) {

            alert(data.mensaje);

            cargarProductos();

        } else if (response.status === 401) {

            alert('Tu sesión ha expirado');

            logout();

        } else {

            alert(data.error);

        }

    } catch (error) {

        console.error(error);

    }
}

async function eliminarProducto(id) {

    try {

        const response = await fetch(API_URL + '/productos/' + id, {

            method: 'DELETE',

            headers: {
                'Authorization': 'Bearer ' + token
            }

        });

        const data = await response.json();

        if (response.ok) {

            alert(data.mensaje);

            cargarProductos();

        } else if (response.status === 401) {

            alert('Tu sesión ha expirado');

            logout();

        } else {

            alert(data.error);

        }

    } catch (error) {

        console.error(error);

    }
}

function logout() {

    localStorage.removeItem('token');

    window.location.href = 'login.html';
}