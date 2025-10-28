let cargos = ["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"];

for (let i = 0; i < cargos.length; i++) {
  let cargo = cargos[i];
  let iniciales = "";

  for (let j = 0; j < cargo.length; j++) {
    if (j == 0 || cargo[j - 1] == " ") {
      iniciales += cargo[j] + ".";
    }
  }

  console.log('"' + cargo + '" → ' + iniciales);
}
