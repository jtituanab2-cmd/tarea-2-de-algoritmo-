let valores = [2, 5, 8, 9, 4, 7];

let sumaPares = 0, contPares = 0;
let sumaImpares = 0, contImpares = 0;

for (let i = 0; i < valores.length; i++) {
  if (valores[i] % 2 == 0) {
    sumaPares += valores[i];
    contPares++;
  } else {
    sumaImpares += valores[i];
    contImpares++;
  }
}

if (contPares > 0) {
  console.log("Promedio de pares: " + (sumaPares / contPares));
} else {
  console.log("No hay números pares.");
}

if (contImpares > 0) {
  console.log("Promedio de impares: " + (sumaImpares / contImpares));
} else {
  console.log("No hay números impares.");
}
