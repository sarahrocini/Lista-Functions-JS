// 12. Temperatura
function verificarTemperatura(temperatura) {
    if (temperatura > 30) {
        return "Quente";
    } else if (temperatura < 18) {
        return "Frio";
    } else {
        return "Agradável";
    }
}

console.log(verificarTemperatura(25));

