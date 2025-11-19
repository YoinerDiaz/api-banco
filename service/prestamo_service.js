const db = require('../db')
//Registrar un usuario

module.exports.registrarPrestamo = async (obj) => {
    const [[[{registro}]]] = await db.query("insert into dbbanco.tbl_prestamo values (null,?,?,current_timestamp,?,?,?,?,?,?)",
        [
            obj.fk_cuenta_prestamo,
            obj.numero,
            obj.valor,
            obj.interes,
            obj.plazo,
            obj.saldo,
            obj.seguro,
            obj.cuota       
        ])
    return registro;
}

module.exports.buscarAllPrestamo = async () => {
    const [registro] = await db.query("select * from dbbanco.tbl_prestamo;")
    return registro;
}