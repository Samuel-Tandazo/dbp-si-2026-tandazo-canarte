const express = require('express');
const app = express();
const PORT = 3000;

// Permite recibir datos en formato JSON
app.use(express.json());

// Publica los archivos de la carpeta public
app.use(express.static('public'));

// "Base de datos" temporal
let productos = [
    { id: 1, nombre: 'Laptop', precio: 850, categoria:'Electronico' },
    { id: 2, nombre: 'Mouse', precio: 15, categoria:'periferico' },
    { id: 3, nombre: 'Teclado', precio: 25, categoria:'periferico' }
];

let siguienteId = 4;

// Listar todos los productos
app.get('/productos', (req, res) => {
    res.json(productos);
});

// Obtener un producto por su nombre
app.get('/productos/buscar', (req, res) => {
    const nombre = String(req.query.nombre);
    const producto = productos.find(p => p.nombre === nombre);
    if (!producto) {
        return res.status(404)
            .json({ error: 'Producto no encontrado' });
    }
    res.json(producto);
});

// Obtener un producto por su id
app.get('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);
    if (!producto) {
        return res.status(404)
            .json({ error: 'Producto no encontrado' });
    }
    res.json(producto);
});



// Crear un producto nuevo
app.post('/productos', (req, res) => {
    const { nombre, precio, categoria } = req.body;
    if (!nombre || precio  === undefined) {
        return res.status(400).json({
            error: 'Nombre,precio y la categoria son obligatorios'
        });
    }else if(precio <= 0){
         return res.status(400).json({
            error: 'Precio no puede ser menos a 0'
    });
}else if(!precio === Number){
         return res.status(400).json({
            error: 'Precio tiene que ser numeros'
    });
}
    const nuevo = {
        id: siguienteId++,
        nombre,
        precio: Number(precio),
        categoria
    };
    productos.push(nuevo);
    res.status(201).json(nuevo);
});

//actuliZA
app.put('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const { nombre, precio, categoria } = req.body;  

    const producto = productos.find(p => p.id === id);
    if (!producto) {
        return res.status(404).json({ error: 'Producto no encontrado' });
    }

    if (precio !== undefined) {
        if (isNaN(Number(precio))) {
            return res.status(400).json({ error: 'Precio tiene que ser un número' });
        }
        if (Number(precio) <= 0) {
            return res.status(400).json({ error: 'Precio no puede ser menor o igual a 0' });
        }
    }

    if (nombre !== undefined) producto.nombre = nombre;
    if (precio !== undefined) producto.precio = Number(precio);
    if (categoria !== undefined) producto.categoria = categoria;

    res.json(producto);
});

// Eliminar un producto
app.delete('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const existe = productos.some(p => p.id === id);
    if (!existe) {
        return res.status(404)
            .json({ error: 'Producto no encontrado' });
    }
    productos = productos.filter(p => p.id !== id);
    res.json({ mensaje: 'Producto eliminado' });
});


// Aquí se agregarán las rutas (Partes 2 a 4)
app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});