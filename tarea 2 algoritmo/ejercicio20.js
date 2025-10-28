let numeros = [2, 5, 8, 9, 4, 7];

let sumaPares = 0;
let contPares = 0;
let sumaImpares = 0;
let contImpares = 0;

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 == 0) {
    sumaPares = sumaPares + numeros[i];
    contPares = contPares + 1;
  } else {
    sumaImpares = sumaImpares + numeros[i];
    contImpares = contImpares + 1;
  }
}

if (contPares > 0) {
  let promPares = sumaPares / contPares;
  console.log("Promedio de pares: " + promPares);
} else {
  console.log("No hay números pares.");
}

if (contImpares > 0) {
  let promImpares = sumaImpares / contImpares;
  console.log("Promedio de impares: " + promImpares);
} else {
  console.log("No hay números impares.");
}
