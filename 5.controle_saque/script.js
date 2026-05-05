let saldo = 1000;
let saque;

while (saldo > 0) {
  saque = parseFloat(prompt());
  if (saque <= saldo) {
    saldo -= saque;
  }
}