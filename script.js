// Función para obtener los datos de una matriz dibujada
function obtenerMatriz(nombre) {
  const filas = parseInt(document.getElementById("inputFilas").value);
  const columnas = parseInt(document.getElementById("inputColumnas").value);
  let matriz = [];
  let inputs = document.querySelectorAll(`.input-${nombre}`);
  let index = 0;

  for (let i = 0; i < filas; i++) {
    matriz[i] = [];
    for (let j = 0; j < columnas; j++) {
      let valor = inputs[index].value;

      // VALIDACIÓN: Si está vacío o no es un número
      if (valor === "" || isNaN(valor)) {
        alert(
          `Error: La celda [${i}][${j}] de la Matriz ${nombre} está vacía o no es un número.`,
        );
        inputs[index].focus(); // Pone el cursor en el error
        return null; // Rompe la ejecución
      }

      matriz[i][j] = Number(valor);
      index++;
    }
  }
  return matriz;
}
