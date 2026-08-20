// 15. Classificação do produto
function classificarProduto(nota) {
    if (nota >= 9) {
        return "Excelente";
    } else if (nota >= 7) {
        return "Bom";
    } else if (nota >= 5) {
        return "Regular";
    } else {
        return "Ruim";
    }
}

console.log(classificarProduto(9));