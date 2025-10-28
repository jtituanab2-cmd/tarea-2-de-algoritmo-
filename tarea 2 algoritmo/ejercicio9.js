let ciudades = ["Milagro", "Guayaquil", "Quito", "Cuenca"];
let ciudadMayor = ciudades[0];

for (let i = 1; i < ciudades.length; i++) {
  if (ciudades[i].length > ciudadMayor.length) {
    ciudadMayor = ciudades[i];
  }
}

console.log("La ciudad con más letras es '" + ciudadMayor + "' (" + ciudadMayor.length + " letras).");
