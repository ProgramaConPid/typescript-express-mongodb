var fs = require("fs");
var path = require("path");
var createTable = function (number) {
    var content = "Tabla de multiplicar del ".concat(number, " \n");
    for (var i = 1; i <= 10; i++) {
        content += "".concat(number, " x ").concat(i, " = ").concat(number * i, " \n");
    }
    console.log(content);
    var route = path.join(__dirname, "tabla-del-".concat(number, ".txt"));
    console.log(route);
    fs.writeFile(route, content, function (err) {
        if (err) {
            console.log("Error al crear el arhcivo");
        }
        else {
            console.log("Se creo el archivo con exito");
        }
    });
};
createTable(8);
