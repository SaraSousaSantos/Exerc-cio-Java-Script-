function valor(preco, desconto) {
  if (desconto === 0) {
    return preco * 2;
  } else if (desconto < 10) {
    return preco + (preco * desconto) / 100;
  } else if (desconto > 10 && desconto < 30) {
    return preco - (preco * desconto) / 100;
  }
}

console.log(valor(100, 0));
console.log(valor(100, 5));
console.log(valor(100, 20));
