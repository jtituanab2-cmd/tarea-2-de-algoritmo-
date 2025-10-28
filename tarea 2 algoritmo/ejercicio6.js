let frases = ["La tecnología avanza", "Innovar para crecer", "Calidad garantizada"];

for (let i = 0; i < frases.length; i++) {
  let frase = frases[i];
  let contador = 0;

  for (let j = 0; j < frase.length; j++) {
    contador++;
  }

  console.log('"' + frase + '" → ' + contador + ' caracteres');
}
