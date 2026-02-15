// Obtener el ID del producto desde la URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

fetch(`https://dummyjson.com/products/${productId}`)
    .then(res => res.json())
    .then(producto => {
        document.getElementById('titulo').value = producto.title;
        document.getElementById('precio').value = producto.price;
        document.getElementById('categoria').value = producto.category;
        document.getElementById('stock').value = producto.stock;
    });

document.getElementById('frmEditar').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const datosActualizados = {
        title: document.getElementById('titulo').value,
        price: parseFloat(document.getElementById('precio').value),
        category: document.getElementById('categoria').value,
        stock: parseInt(document.getElementById('stock').value)
    };

    fetch(`https://dummyjson.com/products/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datosActualizados)
    })
    .then(res => res.json())
    .then(data => {
        alert('Producto actualizado exitosamente');
        window.location.href = 'index.html';
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Hubo un error al actualizar');
    });
});