const db = require('../db')
//Registrar un usuario

module.exports.registrarCiudad = async (obj) => {
    const [[[{registro}]]] = await db.query("insert into dbbanco.tbl_ciudad values (null,?)",
        [
            obj.nombre
            
        ])
    return registro;
}

// buscar ciudad
module.exports.buscarCiudad = async () => {
    const [registro] = await db.query("select * from dbbanco.tbl_ciudad;")
    return registro;
}