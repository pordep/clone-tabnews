const calculadora = require("../models/calculadora.js");

test("somar 2 + 2 deveria retornar 4", () => {
  const resultado = calculadora.somar("banana", 100);
  expect(resultado).toBe(4);
});
