let calificaciones = [65, 80, 90, 50, 75];
let suma = 0;
let contador = 0;

for (let i = 0; i < calificaciones.length; i++) {
  if (calificaciones[i] >= 70) {
    suma = suma + calificaciones[i];
    contador = contador + 1;
  }
}

if (contador > 0) {
  let promedio = suma / contador;
  console.log("Promedio de calificaciones ≥ 70: " + promedio);
} else {
  console.log("No hay calificaciones mayores o iguales a 70.");
}
