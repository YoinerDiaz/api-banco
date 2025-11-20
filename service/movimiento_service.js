const db = require('../db')
//Registrar un usuario

module.exports.registrarMovimiento = async (obj) => {
    const [[[{registro}]]] = await db.query("insert into dbbanco.tbl_movimiento values (null,?,?,current_timestamp,?,?,?)",
        [
            obj.fk_cuenta_movimiento,
            obj.fk_sucursal_movimiento,
            obj.valor,
            obj.fk_tipo_movimiento,
            obj.descripcion 
        ])
    return registro;
}

module.exports.buscarAllMovimiento = async () => {
    const [registro] = await db.query("select * from dbbanco.tbl_movimiento;")
    return registro;
}


// Buscar movimiento por ID
module.exports.buscarMovimientoPorId = async (id) => {
    const [[registro]] = await db.query(
        "SELECT * FROM dbbanco.tbl_movimiento WHERE id_movimiento = ?",
        [id]
    );
    return registro;
};

// Actualizar movimiento
module.exports.actualizarMovimiento = async (id, obj) => {
    const resultado = await db.query(
        `UPDATE dbbanco.tbl_movimiento
        SET 
            fk_cuenta_movimiento = ?,
            fk_sucursal_movimiento = ?,
            valor = ?,
            fk_tipo_movimiento = ?,
            descripcion = ?
        WHERE id_movimiento = ?`,
        [
            obj.fk_cuenta_movimiento,
            obj.fk_sucursal_movimiento,
            obj.valor,
            obj.fk_tipo_movimiento,
            obj.descripcion,
            id
        ]
    );

    return resultado;
};