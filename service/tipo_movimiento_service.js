const db = require('../db')
//Registrar un usuario

module.exports.registrarTipoMovimiento = async (obj) => {
    const [[[{registro}]]] = await db.query("insert into dbbanco.tbl_tipo_movimiento values (null,?)",
        [
            obj.tipo_movimiento
            
        ])
    return registro;
}

module.exports.buscarTipoMovimiento = async () =>{
    const [registros] = await db.query("select * from dbbanco.tbl_tipo_movimiento;");
    return registros;
}


// Buscar por id
module.exports.buscarPorId = async (id) =>{
    const [[registro]] = await db.query(
        "SELECT * FROM dbbanco.tbl_tipo_movimiento WHERE id_tipo_movimiento = ?",
        [id]
    );
    return registro;
};

// Actualizar
module.exports.actualizarTipoMovimiento = async (id, obj) =>{
    await db.query(
        "UPDATE dbbanco.tbl_tipo_movimiento SET tipo_movimiento = ? WHERE id_tipo_movimiento = ?",
        [obj.tipo_movimiento, id]
    );
    return true;
};
