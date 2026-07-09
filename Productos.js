const conexion = require('./database.js'); 

function obtenerProductos(callback) {
    const consulta = 'SELECT * FROM productos';
    conexion.query(consulta, function(error, resultados) {
        if (error) {
            callback(error, null);
            return;
        }
        callback(null, resultados);
    });
}

function insertarProducto(Cod_Producto,Nom_Prod,Desc_Producto,Can_Producto,Pre_Producto,Est_Producto, callback) {
    const consulta = 'INSERT INTO productos (Cod_Producto, Nom_Prod, Desc_Producto, Can_Producto, Pre_Producto, Est_Producto) VALUES (?, ?, ?, ?, ?, ?)';
    
    const valores = [Cod_Producto, Nom_Prod, Desc_Producto, Can_Producto, Pre_Producto, Est_Producto];
    conexion.query(consulta, valores, function(error, resultados) {
        if (error) {
            callback(error, null);
            return;
        }
        callback(null, resultados);
    });

}

function actualizarProducto(Cod_Producto_Original, Cod_Producto, Nom_Prod, Desc_Producto, Can_Producto, Pre_Producto, Est_Producto, callback) {

const colsulta = 'UPDATE productos SET Cod_Producto = ?, Nom_Prod = ?, Desc_Producto = ?, Can_Producto = ?, Pre_Producto = ?, Est_Producto = ? WHERE Cod_Producto = ?';

const valores = [Cod_Producto, Nom_Prod, Desc_Producto, Can_Producto, Pre_Producto, Est_Producto, Cod_Producto_Original];

conexion.query(colsulta, valores, function(error, resultados) {
    if (error) {
        callback(error, null);
        return;
    }
    callback(null, resultados);

});

}


function eliminarProducto(Cod_Producto, callback) {
const consulta = 'DELETE FROM productos WHERE Cod_Producto = ?';

conexion.query(consulta, [Cod_Producto], function(error, resultados) {
    if (error) {
        callback(error, null);
        return;
    }
    callback(null, resultados);

});

}

        
module.exports = { obtenerProductos, 
    insertarProducto, 
    actualizarProducto, 
    eliminarProducto };