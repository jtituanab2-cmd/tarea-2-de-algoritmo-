let cargo = "Director General Académico";
let iniciales = "";

for (let i = 0; i < cargo.length; i++) {
  if (i === 0 || cargo[i - 1] === " ") {
    iniciales += cargo[i] + ".";
  }
}

console.log(iniciales);