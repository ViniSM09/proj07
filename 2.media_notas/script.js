let soma = 0;
let count = 0;
let nota;

while (true) {
  nota = parseFloat(prompt());
  if (nota < 0) break;
  soma += nota;
  count++;
}

if (count > 0) console.log(soma / count);