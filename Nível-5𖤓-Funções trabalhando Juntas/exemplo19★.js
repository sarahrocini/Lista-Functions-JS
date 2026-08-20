// 19. Média + classificação
function calcularMedia(nota1, nota2, nota3) {
    console.log((nota1 + nota2 + nota3) / 3);
}

function classificarMedia(media) {
    if (media >= 7) {
        console.log("Aprovado");
    } else {
        console.log("Reprovado");
    }
}

calcularMedia(7, 8, 9);
classificarMedia(8);