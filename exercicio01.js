paises = [
  "Albânia",
  "Bolívia",
  "Canadá",
  "Dinamarca",
  "Etiópia",
  "Finlândia",
  "Alemanha",
  "Hungria",
  "Irlanda",
  "Japão",
  "Quênia",
];

for (let i = 0; i < paises.length; i++) {
  console.log(paises[i]);
}

function numeroDePaises(paises) {
  return paises.length;
}
console.log(numeroDePaises(paises));

paises.unshift("Portugal");
console.log(paises);

paises.push("Espanha");
console.log(paises);

const finais3 = paises.splice(10, 13);
console.log(finais3);

const paisesNovo = paises.join(" - ");
console.log(paisesNovo);
