let numeros = [3, -5, 0, 7, -1, -8];
let negativos = 0;

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] < 0) {
    negativos++;
  }
}

console.log("Cantidad de negativos: " + negativos);
