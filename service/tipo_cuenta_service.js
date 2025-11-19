const db = require('../db')
//Registrar un usuario

module.exports.registrarTipoCuenta = async (obj) => {
    const [[[{registro}]]] = await db.query("insert into dbbanco.tbl_tipo_cuenta values (null,?)",
        [
            obj.tipo_cuenta,     
        ])
    return registro;
}

module.exports.buscarTipoCuenta = async () => {
    const [registro] = await db.query("select * from dbbanco.tbl_tipo_cuenta;")
    return registro;
}
