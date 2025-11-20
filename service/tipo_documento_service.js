const db = require('../db')
//Registrar un usuario

module.exports.registrarTipoDocumento = async (obj) => {
    try {
        const [result] = await db.query(
            "INSERT INTO dbbanco.tbl_tipo_documento (tipo_documento, sigla) VALUES (?, ?)",
            [
                obj.tipo_documento,
                obj.sigla
            ]
        );

        return result.insertId; // <--- esto sí existe siempre
    } catch (err) {
        console.log("SQL ERROR:", err.message);
        throw err;
    }
};

module.exports.buscarTipoDocumento = async () => {
    const [registro] = await db.query("select * from dbbanco.tbl_tipo_documento;")
    return registro;
}


// Editar
module.exports.actualizarTipoDocumento = async (obj) => {
    const [result] = await db.query(
        "update dbbanco.tbl_tipo_documento set tipo_documento=?, sigla=? where id_tipo_documento=?",
        [
            obj.tipo_documento,
            obj.sigla,
            obj.id_tipo_documento
        ]
    )

    return result.affectedRows;
}