const { calcular } = require('../src/logica');

test('deve multiplicar preço por quantidade corretamente', () => {
    const resultado = calcular(10, 3);
    expect(resultado).toBe(30);
});

test('deve retornar zero se a quantidade for zero', () => {
    expect(calcular(10, 0)).toBe(0);
})

test('deve lançar um erro se o preço for negativo', () => {
    expect(() => calcular(-5, 2)).toThrow("Preço e quantidade devem ser valores positivos");
})