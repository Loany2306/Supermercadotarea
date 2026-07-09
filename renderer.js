const { obtenerProductos, 
    insertarProducto, 
    actualizarProducto, 
    eliminarProducto } = require("./Productos.js");

const btnCargar = document.getElementById("btnCargar");
const btnGuardar = document.getElementById("btnGuardar");

const tablaProductos = document.getElementById("tablaProductos");

const cod_producto = document.getElementById("cod_producto");
const nom_producto = document.getElementById("nom_producto");
const desc_producto = document.getElementById("desc_producto");
const can_producto = document.getElementById("can_producto");
const pre_producto = document.getElementById("pre_producto");
const est_producto = document.getElementById("est_producto");

let idEditar = null;

btnCargar.addEventListener("click", function() {
    cargarProductos();
});

btnGuardar.addEventListener("click", function() {
    if (
        cod_producto.value === "" ||
        nom_producto.value === "" ||
        desc_producto.value === "" ||
        can_producto.value === "" ||
        pre_producto.value === "" ||
        est_producto.value === ""
    ) {
        alert("Debe completar todos los campos.");
        return;
    }

    if (idEditar === null) {
        insertarProducto(
            cod_producto.value,
            nom_producto.value,
            desc_producto.value,
            Number(can_producto.value),
            Number(pre_producto.value),
            est_producto.value,
            function(error) {
                if (error) {
                    console.error("Error al insertar producto:", error);
                    alert("Error: " + error.message);
                    return;
                }

                alert("Producto guardado correctamente.");
                limpiarFormulario();
                cargarProductos();
            }
        );
    } else {
        actualizarProducto(
            idEditar,
            cod_producto.value,
            nom_producto.value,
            desc_producto.value,
            Number(can_producto.value),
            Number(pre_producto.value),
            est_producto.value,
            function(error) {
                if (error) {
                    console.error("Error al actualizar producto:", error);
                    alert("Error: " + error.message);
                    return;
                }

                alert("Producto actualizado correctamente.");
                limpiarFormulario();
                cargarProductos();
            }
        );
    }
});

function cargarProductos() {
    obtenerProductos(function(error, productos) {
        if (error) {
            console.error("Error al obtener productos:", error);
            alert("Error: " + error.message);
            return;
        }

        tablaProductos.innerHTML = "";

        productos.forEach(function(producto) {
            let fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${producto.Cod_Producto}</td>
                <td>${producto.Nom_Prod}</td>
                <td>${producto.Desc_Producto}</td>
                <td>${producto.Can_Producto}</td>
                <td>${producto.Pre_Producto}</td>
                <td>${producto.Est_Producto}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editarProducto(
                        '${producto.Cod_Producto}',
                        '${producto.Nom_Prod}',
                        '${producto.Desc_Producto}',
                        ${producto.Can_Producto},
                        ${producto.Pre_Producto},
                        '${producto.Est_Producto}'
                    )">
                        Editar
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="borrarProducto('${producto.Cod_Producto}')">
                        Eliminar
                    </button>
                </td>
            `;

            tablaProductos.appendChild(fila);
        });
    });
}

function editarProducto(Cod_Producto, Nom_Prod, Desc_Producto, Can_Producto, Pre_Producto, Est_Producto) {
    idEditar = Cod_Producto;

    cod_producto.value = Cod_Producto;
    nom_producto.value = Nom_Prod;
    desc_producto.value = Desc_Producto;
    can_producto.value = Can_Producto;
    pre_producto.value = Pre_Producto;
    est_producto.value = Est_Producto;

    btnGuardar.textContent = "Actualizar";
    btnGuardar.classList.remove("btn-success");
    btnGuardar.classList.add("btn-warning");
}

function borrarProducto(Cod_Producto) {
    let confirmacion = confirm("Esta seguro de que desea eliminar este producto?");

    if (!confirmacion) {
        return;
    }

    eliminarProducto(Cod_Producto, function(error) {
        if (error) {
            console.error("Error al eliminar producto:", error);
            alert("Error: " + error.message);
            return;
        }

        alert("Producto eliminado correctamente.");
        limpiarFormulario();
        cargarProductos();
    });
}

function limpiarFormulario() {
    cod_producto.value = "";
    nom_producto.value = "";
    desc_producto.value = "";
    can_producto.value = "";
    pre_producto.value = "";
    est_producto.value = "";
    idEditar = null;

    btnGuardar.textContent = "Guardar Producto";
    btnGuardar.classList.remove("btn-warning");
    btnGuardar.classList.add("btn-success");

    cod_producto.focus();
}

window.editarProducto = editarProducto;
window.borrarProducto = borrarProducto;