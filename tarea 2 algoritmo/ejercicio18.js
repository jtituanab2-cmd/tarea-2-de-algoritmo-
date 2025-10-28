let edades = [17, 20, 35, 15, 18];

let sumaMayores = 0;
let contMayores = 0;
let sumaMenores = 0;
let contMenores = 0;

for (let i = 0; i < edades.length; i++) {
  if (edades[i] >= 18) {
    sumaMayores = sumaMayores + edades[i];
    contMayores = contMayores + 1;
  } else {
    sumaMenores = sumaMenores + edades[i];
    contMenores = contMenores + 1;
  }
}

if (contMayores > 0) {
  let promMayores = sumaMayores / contMayores;
  console.log("Promedio de mayores de edad: " + promMayores);
} else {
  console.log("No hay mayores de edad.");
}

if (contMenores > 0) {
  let promMenores = sumaMenores / contMenores;
  console.log("Promedio de menores de edad: " + promMenores);
} else {
  console.log("No hay menores de edad.");
}
