const fs = require("fs")
const path = require("path")

const createTable = (number: number):void => {
  let content = `Tabla de multiplicar del ${number} \n`
  for (let i = 1; i <= 10; i++) {
    content += `${number} x ${i} = ${number * i} \n`
  }

  const route = path.join(__dirname, `tabla-del-${number}.txt`)

  fs.writeFile(route, content, (err:any) => {
    if (err) {
      console.log("Error al crear el arhcivo");
    } else {
      console.log("Se creo el archivo con exito");
    }
  })
}

createTable(8);
