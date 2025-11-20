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
    const [registro] = await db.query("select * from dbbanco.tbl_cuenta");

    // Convertir manualmente a boolean
    const cuentas = registro.map(cuenta => ({
        ...cuenta,
        gran_movimiento: cuenta.gran_movimiento === 1,
        sobregiro_no_autorizado: cuenta.sobregiro_no_autorizado === 1
    }));

    return cuentas;
};

module.exports.buscarCuentaPorId = async (id) => {
    const [[cuenta]] = await db.query(
        "SELECT * FROM dbbanco.tbl_cuenta WHERE id_cuenta = ?",
        [id]
    );

    if (!cuenta) return null;

    return {
        ...cuenta,
        gran_movimiento: cuenta.gran_movimiento === 1,
        sobregiro_no_autorizado: cuenta.sobregiro_no_autorizado === 1
    };
};

// Actualizar cuenta
module.exports.actualizarCuenta = async (id, obj) => {
    const resultado = await db.query(
        `UPDATE dbbanco.tbl_cuenta
        SET numero = ?, 
            fk_tipo_cuenta = ?, 
            fk_sucursal = ?, 
            saldo = ?, 
            sobregiro = ?, 
            gran_movimiento = ?, 
            sobregiro_no_autorizado = ?
        WHERE id_cuenta = ?`,
        [
            obj.numero,
            obj.fk_tipo_cuenta,
            obj.fk_sucursal,
            obj.saldo,
            obj.sobregiro,
            obj.gran_movimiento,
            obj.sobregiro_no_autorizado,
            id
        ]
    );
    return resultado;
};