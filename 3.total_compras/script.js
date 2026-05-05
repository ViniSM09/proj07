let total = 0;
let valor;

while (true) {
  valor = parseFloat(prompt());
  if (valor === 0) break;
  total += valor;
}

console.log(total);