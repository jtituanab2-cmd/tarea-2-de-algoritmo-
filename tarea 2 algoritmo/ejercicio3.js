let producto = "Laptop";
let invertido = "";
let i = producto.length - 1;

while (i >= 0) {
  invertido += producto[i];
  i--;
}

console.log(invertido);