let skip = 0;
const limit = 10;
let totalPro = 0;
let filtros = {};

const cargarCategorias = (categorias) => {

    const selectCategorias = document.getElementById("Categoria");

    categorias.forEach(c => {
        const categoria = document.createElement("option");
        categoria.value = c;
        categoria.textContent = c;

        selectCategorias.appendChild(categoria);
    });
}
fetch(`https://dummyjson.com/products/category-list`)
        .then(respuesta => respuesta.json())
        .then( data => {
            const categoria = data;
            console.log("Productos recibidos:", categoria);
            cargarCategorias(categoria);
        })
        .catch(error => {
            console.error("Error al cargar las categorias:", error);
            alert("Hubo un error al cargar las categorias. Revisa la consola.");
        })
        
const obtenerProductos =(filtros = {} )=>{
    let url = ``;
     // Si hay búsqueda activa, cambia la URL base
    if (filtros.busqueda) {
        url = `https://dummyjson.com/products/search?q=${filtros.busqueda}&limit=${limit}&skip=${skip}`;
    }  else if (filtros.categoria) {
        url = `https://dummyjson.com/products/category/${filtros.categoria}?limit=${limit}&skip=${skip}`;
    } else {
        url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
    }
    if (filtros.ordenar) {
        url += `&sortBy=${filtros.ordenar.campo}&order=${filtros.ordenar.tipo}`;
    }

    fetch(url)
        .then(respuesta => respuesta.json())
        .then( data => {
            totalPro = data.total;
            const productos = data.products;
            console.log("Productos recibidos:", productos);
            cargarProductos(productos);
            informacionBotones();
        })
        .catch(error => {
            console.error("Error al cargar los productos:", error);
            alert("Hubo un error al cargar los productos. Revisa la consola.");
        })
}


const cargarProductos = (productos) => {

    const tablaproductos = document.getElementById("productosBody");

    tablaproductos.innerHTML = "";

    productos.forEach(p => {
        const productfila = document.createElement("tr");
        productfila.innerHTML = `
            <td>${p.id}</td>
            <td><img src="${p.thumbnail}" alt=""></td>
            <td>${p.title}</td>
            <td>${p.price}</td>
            <td>${p.category}</td>
            <td>${p.stock}</td>
            <td id="btnsAcciones">
                <button id="btnEditar" onclick="window.location.href='editarProducto.html?id=${p.id}'">Editar</button>
                <button id="btnEliminar" onclick="eliminarProducto(${p.id})">Eliminar</button>
            </td>
        `;
        tablaproductos.appendChild(productfila);
    });
}


const informacionBotones = () => {
    const btnAnterior = document.getElementById("btnAnterior");
    const btnSig = document.getElementById("btnSiguiente");
    const informacion = document.getElementById("infoPag");

    btnAnterior.disabled = skip === 0;
    btnSig.disabled = skip + limit >= totalPro;

    const paginaActual = Math.floor(skip / limit) + 1;
    const totalPaginas = Math.ceil(totalPro / limit);
    informacion.textContent = `Página ${paginaActual} de ${totalPaginas}`;
}


const pagAnterior = () =>{
    if(skip > 0){
        skip -= limit;
        obtenerProductos(filtros);
    }
}
const pagSiguiente = () =>{
    if(skip + limit < totalPro){
        skip+= limit;
        obtenerProductos(filtros);
    }
}


const buscarProductos = () => {
    const inputBusqueda = document.getElementById("inputBus");
    const textoBusqueda = inputBusqueda.value.trim();

    skip = 0;

    if(textoBusqueda){
        filtros.busqueda = textoBusqueda;
        delete filtros.categoria;
        document.getElementById("Categoria").value = "";
    } else {
        delete filtros.busqueda;
    }
    obtenerProductos(filtros);
}


const filtrarCategoria = () => {
    const selectCategoria = document.getElementById("Categoria");
    const categoriaSeleccionada = selectCategoria.value;
    
    skip = 0;
    
    // Actualiza los filtros activos
    if (categoriaSeleccionada) {
        // Si hay categoría, agrega el filtro
        filtros.categoria = categoriaSeleccionada;
        // Limpia otros filtros incompatibles
        delete filtros.busqueda;
        document.getElementById("inputBus").value = "";
    } else {
        delete filtros.categoria;
    }
    obtenerProductos(filtros);
}


const ordenamiento = () => {
    const selectOrden = document.getElementById("ordenamiento");
    const ordenSeleccionado = selectOrden.value;

    skip = 0;

    if (ordenSeleccionado) {
        const [campo, tipo] = ordenSeleccionado.split('-');
        filtros.ordenar = { campo, tipo };
    } else {
        delete filtros.ordenar;
    }
    obtenerProductos(filtros);
}


const eliminarProducto = (id) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este producto?')) {
        return; // Si cancela, no hace nada
    }

    fetch(`https://dummyjson.com/products/${id}`, {
        method: 'DELETE'
    })
    .then(res => res.json())
    .then(data => {
        console.log('Producto eliminado:', data);

        alert(`Producto "${data.title}" eliminado exitosamente`);
        obtenerProductos(filtros);
    })
    .catch(error => {
        console.error('Error al eliminar:', error);
        alert('Hubo un error al eliminar el producto');
    });
}

document.addEventListener("DOMContentLoaded", () => {
    obtenerProductos();

    document.getElementById("btnBuscar").addEventListener("click", buscarProductos);
    document.getElementById("inputBus").addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            buscarProductos();
        }
    });

    document.getElementById("btnBuscar").addEventListener("click", buscarProductos);

    document.getElementById("Categoria").addEventListener("change", filtrarCategoria);

    document.getElementById("ordenamiento").addEventListener("change", ordenamiento);
});

