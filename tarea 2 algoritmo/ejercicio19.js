let numeros = [3, 5];

for (let i = 0; i < numeros.length; i++) {
  let n = numeros[i];
  console.log("Tabla del " + n + ":");

  for (let j = 1; j <= 10; j++) {
    let resultado = n * j;
    console.log(resultado);
  }

  console.log(""); // Línea en blanco entre tablas
}
