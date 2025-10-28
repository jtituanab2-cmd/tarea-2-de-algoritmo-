let notas = [65, 80, 90, 50, 75];
let suma = 0;
let cont = 0;

for (let i = 0; i < notas.length; i++) {
  if (notas[i] >= 70) {
    suma += notas[i];
    cont++;
  }
}

if (cont > 0) {
  let promedio = suma / cont;
  console.log("Promedio de notas ≥ 70: " + promedio);
} else {
  console.log("No hay notas mayores o iguales a 70.");
}
