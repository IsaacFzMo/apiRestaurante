const tabla = document.getElementById('tablaProductos');
const selectCategoria = document.getElementById('categoria');

const token = localStorage.getItem('token');
console.log(token);

async function cargarProductos() {

    const response = await fetch('http://localhost:3000/productos');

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

}

cargarProductos();
async function cargarCategorias() {

    const response = await fetch('http://localhost:3000/categorias');

    const data = await response.json();

    data.forEach(categoria => {

        selectCategoria.innerHTML += `
        
            <option value="${categoria.id_categorias}">
                ${categoria.nombre}
            </option>

        `;

    });

}
cargarCategorias();

async function crearProducto() {

    const nombre = document.getElementById('nombre').value;
    const precio = document.getElementById('precio').value;
    const cantidad = document.getElementById('cantidad').value;
    const categoria = document.getElementById('categoria').value;

    try {

        const response = await fetch('http://localhost:3000/productos', {

            method: 'POST',

            headers: {

                'Content-Type': 'application/json',

                'Authorization': `Bearer ${token}`

            },

            body: JSON.stringify({

                nombre,
                precio,
                cantidad,
                id_categorias: categoria

            })

        });

        const data = await response.json();

        alert(data.mensaje);

        cargarProductos();

    } catch (error) {

        console.log(error);

    }

}

async function eliminarProducto(id) {

    try {

        const response = await fetch(`http://localhost:3000/productos/${id}`, {

            method: 'DELETE',

            headers: {

                'Authorization': `Bearer ${token}`

            }

        });

        const data = await response.json();

        alert(data.mensaje);

        cargarProductos();

    } catch (error) {

        console.log(error);

    }

}