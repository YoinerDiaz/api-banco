const db = require('../db')
//Registrar un usuario

module.exports.registrarCuenta = async (obj) => {
    const [[[{registro}]]] = await db.query("insert into dbbanco.tbl_cuenta values (null,?,current_timestamp,?,?,?,?,?,?)",
        [
            obj.numero,
            obj.fk_tipo_cuenta,
            obj.fk_sucursal,
            obj.saldo,
            obj.sobregiro,
            obj.gran_movimiento,
            obj.sobregiro_no_autorizado   
        ])
    return registro;
}

//buscar cuenta

module.exports.buscarCuenta = async () => {
    const [registro] = await db.query("select id_cuenta, numero from dbbanco.tbl_cuenta")
    return registro;
}

module.exports.buscarAllCuenta = async () => {
    const [registro] = await db.query("select * from dbbanco.tbl_cuenta;")
    return registro;
}