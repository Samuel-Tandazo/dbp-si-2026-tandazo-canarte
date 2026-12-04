const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');
const eliminar= document.getElementById('eliminar');
const inputId = document.getElementById('id');
const buscar = document.getElementById('buscar');
const inputIdBuscar = document.getElementById('idbuscar');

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

buscar.addEventListener('submit', async (e) => {
    e.preventDefault();
    const idProducto = inputIdBuscar.value;
    await buscarProducto(idProducto);
    inputIdBuscar.value = '';
})

async function buscarProducto(id){
    const respuesta = await fetch(`/productos/${id}`, {
        method: 'GET'
    });
    if (respuesta.ok) {
        const producto = await respuesta.json();
        alert(`Producto encontrado: ${producto.id} - ${producto.nombre}: $${producto.precio} - ${producto.categoria}`);
    } else {
        alert('Producto no encontrado o inexistente');
    }
}

eliminar.addEventListener('submit', async (e) => {
    e.preventDefault(); 
    const idProducto = inputId.value;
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
        alert('Error al eliminar el producto');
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