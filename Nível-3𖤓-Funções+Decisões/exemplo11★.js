// 11. Verificar acesso
function verificarAcesso(idade) {
    if (idade >= 16) {
        return "Acesso permitido";
    } else {
        return "Acesso negado";
    }
}

console.log(verificarAcesso(18));
