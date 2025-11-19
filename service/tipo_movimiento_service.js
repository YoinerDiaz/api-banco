const db = require('../db')
//Registrar un usuario

module.exports.registrarTipoMovimiento = async (obj) => {
    const [[[{registro}]]] = await db.query("insert into dbbanco.tbl_tipo_movimiento values (null,?)",
        [
            obj.tipo_movimiento
            
        ])
    return registro;
}

module.exports.buscarTipoMovimiento = async () =>{
    const [registros] = await db.query("select * from dbbanco.tbl_tipo_movimiento;");
    return registros;
}