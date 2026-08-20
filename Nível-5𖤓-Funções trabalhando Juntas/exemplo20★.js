// 20. Sistema de ingresso
function calcularSubtotal(preco, quantidade) {
    console.log(preco * quantidade);
}

function calcularDesconto(valor, percentual) {
    console.log(valor * percentual / 100);
}

function calcularTotal(subtotal, desconto) {
    console.log(subtotal - desconto);
}

calcularSubtotal(40, 4);
calcularDesconto(160, 15);
calcularTotal(160, 24);