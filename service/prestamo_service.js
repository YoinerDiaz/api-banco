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

module.exports.actualizarPrestamo = async (obj) => {
    const [result] = await db.query(
        `UPDATE dbbanco.tbl_prestamo 
         SET fk_cuenta_prestamo = ?, numero = ?, valor = ?, interes = ?, 
             plazo = ?, saldo = ?, seguro = ?, cuota = ?
         WHERE id_prestamo = ?`,
        [
            obj.fk_cuenta_prestamo,
            obj.numero,
            obj.valor,
            obj.interes,
            obj.plazo,
            obj.saldo,
            obj.seguro,
            obj.cuota,
            obj.id_prestamo
        ]
    );

    return result.affectedRows;
}