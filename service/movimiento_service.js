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