let productos = ["Laptop", "Celular", "Tablet"];

for (let i = 0; i < productos.length; i++) {
  let producto = productos[i];
  let invertido = "";
  let j = producto.length - 1;

  while (j >= 0) {
    invertido += producto[j];
    j--;
  }

  console.log('"' + producto + '" → "' + invertido + '"');
}
