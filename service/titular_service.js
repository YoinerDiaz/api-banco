const db = require('../db')
//Registrar un usuario

module.exports.registrarTitular = async (obj) => {
    const [[[{registro}]]] = await db.query("insert into dbbanco.tbl_titular values (null,?,?)",
        [
            obj.fk_cuenta,
            obj.fk_cuenta_habiente
            
        ])
    return registro;
}

module.exports.buscarAllTitular = async () => {
    const [registro] = await db.query("select * from dbbanco.tbl_titular;")
    return registro;
}

// ACTUALIZAR titular
module.exports.actualizarTitular = async (obj) => {
    const [result] = await db.query(
        `UPDATE dbbanco.tbl_titular 
         SET fk_cuenta = ?, fk_cuenta_habiente = ?
         WHERE id_titular = ?`,
        [
            obj.fk_cuenta,
            obj.fk_cuenta_habiente,
            obj.id_titular
        ]
    );
    return result.affectedRows;
}