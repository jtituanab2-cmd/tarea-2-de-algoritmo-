let edades = [17, 20, 35, 15, 18];

let sumaMayores = 0, contMayores = 0;
let sumaMenores = 0, contMenores = 0;

for (let i = 0; i < edades.length; i++) {
  if (edades[i] >= 18) {
    sumaMayores += edades[i];
    contMayores++;
  } else {
    sumaMenores += edades[i];
    contMenores++;
  }
}

if (contMayores > 0) {
  console.log("Promedio de mayores de edad: " + (sumaMayores / contMayores));
} else {
  console.log("No hay mayores de edad.");
}

if (contMenores > 0) {
  console.log("Promedio de menores de edad: " + (sumaMenores / contMenores));
} else {
  console.log("No hay menores de edad.");
}
