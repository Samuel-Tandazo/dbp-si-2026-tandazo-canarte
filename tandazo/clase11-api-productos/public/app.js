const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');
const eliminar = document.getElementById('eliminar');
const inputId = document.getElementById('id');

// GET: obtiene y muestra los productos
async function cargarProductos() {
    const respuesta = await fetch('/productos');
    const productos = await respuesta.json();
    lista.innerHTML = '';
    productos.forEach(p => {
        const li = document.createElement('li');
        li.textContent = `${p.id} - ${p.nombre}: $${p.precio} - ${p.categoria}`;
        lista.appendChild(li);
    });
}

// DELETE: envía el ID a eliminar a la API
eliminar.addEventListener('submit', async (e) => {
    e.preventDefault();
    const idProducto = inputId.value.trim();
    if (!idProducto) {
        alert('Ingresa un ID válido');
        return;
    }
    await eliminarProducto(idProducto);
    inputId.value = '';
});

async function eliminarProducto(id) {
    const respuesta = await fetch(`/productos/${id}`, {
        method: 'DELETE'
    });
    if (respuesta.ok) {
        cargarProductos();
    } else {
        const errorData = await respuesta.json();
        alert(errorData.error || 'Error al eliminar el producto');
    }
}

// POST: envía el formulario a la API
formulario.addEventListener('submit', async (e) => {
    e.preventDefault();
    await fetch('/productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            nombre: document.getElementById('nombre').value,
            precio: document.getElementById('precio').value,
            categoria: document.getElementById('categoria').value
        })
    });
    formulario.reset();
    cargarProductos();
});

cargarProductos();