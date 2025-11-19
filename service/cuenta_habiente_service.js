const db = require('../db')
//Registrar un usuario

module.exports.registrarCuentaHabiente = async (obj) => {
    const [[[{ registro }]]] = await db.query("insert into dbbanco.tbl_cuenta_habiente values (null,?,?,?,?,?,?,?)",
        [
            obj.nombre,
            obj.fk_tipo_documento,
            obj.documento,
            obj.direccion,
            obj.telefono,
            obj.fk_ciudad,
            obj.clave

        ])
    return registro;
}

module.exports.buscarCuentaHabiente = async () => {
    const [registros] = await db.query("select id_cuenta_habiente, documento from dbbanco.tbl_cuenta_habiente;");
    return registros;
}

module.exports.buscarAllCuentaHabiente = async () => {
    const [registro] = await db.query("select * from dbbanco.tbl_cuenta_habiente;")
    return registro;
}

// Editar
module.exports.editarCuentaHabiente = async (obj) => {
    const [result] = await db.query("UPDATE dbbanco.tbl_cuenta_habiente SET nombre = ?, fk_tipo_documento = ?, documento = ?, direccion = ?, telefono = ?, fk_ciudad = ? WHERE id_cuenta_habiente = ?"
    , [
            obj.nombre,
            obj.fk_tipo_documento,
            obj.documento,
            obj.direccion,
            obj.telefono,
            obj.fk_ciudad,
            obj.id_cuenta_habiente
        ]);

    return result.affectedRows;
};

