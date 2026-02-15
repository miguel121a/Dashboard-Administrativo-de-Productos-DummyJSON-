document.getElementById('frmAgregar').addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nuevoProducto = {
                thumbnail: document.getElementById('imagen').value,
                title: document.getElementById('titulo').value,
                price: parseFloat(document.getElementById('precio').value),
                category: document.getElementById('categoria').value,
                stock: parseInt(document.getElementById('stock').value)
            };

            fetch('https://dummyjson.com/products/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(nuevoProducto)
            })
            .then(res => res.json())
            .then(data => {
                console.log('Producto agregado:', data);
                alert(`Producto "${data.title}" agregado exitosamente con ID: ${data.id}`);
                
                window.location.href = 'index.html';
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Hubo un error al agregar el producto');
            });
        });