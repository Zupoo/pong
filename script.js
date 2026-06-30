const tela = document.getElementById("tela");     // pega o canvas do HTML pelo id "tela" (localiza ele la no html pra poder usar ele no JS)
const ctx = tela.getContext("2d");       // pega a ferramenta de desenho 2D do canvas (agora posso usar a funcçoes 2d do canvas pra desenhar )
const jogador = {       //criando o objeto jogador
    x: 350,
    y: 550,
    largura: 100,
    altura: 20,
    velocidade: 350,
    pontucao: 0
};
const jogador2 = {       //criando o objeto jogador
    x: 350,
    y: 25,
    largura: 100,
    altura: 20,
    velocidade: 350,
    pontuacao: 0
};


const bola ={
    x: 600,
    y: 300,
    largura: 20,
    altura: 20,
    velocidadeX: 100,
    velocidadeY: 100,
    velocidade_padrao: 100
};

const teclas = {};



function atualizar() {

    ctx.clearRect(0, 0, tela.width, tela.height);  //apaga a area retangular, começando no 0 0 e apaga até o tamanho da tela inteira ou seja apaga tudo

    //---------------------------------Movimentar jogador---------------------------------
    if (teclas["a"]) {
        jogador.x -= jogador.velocidade / 60;  //dividido por 60 pq cada vez q o codigo passa aqui é 1 frame e tem aproximadamente 60 fps
        if (jogador.x < 0 ){ //limitando bordas se o jogador passou o pixel 0 
            jogador.x = 0; //ele volta pro 0
        }
    }
    if (teclas["d"]) {
        jogador.x += jogador.velocidade / 60;
        if (jogador.x > tela.width - jogador.largura){
            jogador.x = tela.width - jogador.largura
        }
    }
    if (teclas["ArrowRight"]) {
        jogador2.x += jogador2.velocidade / 60;
        if (jogador2.x > tela.width - jogador2.largura){
            jogador2.x = tela.width - jogador2.largura
        }
    }
    if (teclas["ArrowLeft"]) {
        jogador2.x -= jogador2.velocidade / 60;
        if (jogador2.x < 0 ){ //limitando bordas se o jogador passou o pixel 0 
            jogador2.x = 0; //ele volta pro 0
        }
    }        
    //---------------------------------Movimentar bola---------------------------------
    bola.x += bola.velocidadeX / 60
    bola.y += bola.velocidadeY / 60

    if (bola.x <= 0){
        bola.x = 0
        bola.velocidadeX *= (-1)
    }
    if (bola.x + bola.largura >= tela.width){  
        bola.x = tela.width - bola.largura
        bola.velocidadeX *= (-1)
    }

    // comentando o limite de cima e de baixo pra bola passar do limite e contar ponto pro adverssario
    // if (bola.y <= 0){
    //     bola.y = 0
    //     bola.velocidadeY *= (-1)
    // }

    // if (bola.y + bola.altura >= tela.height){
    //     bola.y = tela.height - bola.altura
    //     bola.velocidadeY *= (-1)
    // }
    
    //---------------------------------Movimentar identificando colisao---------------------------------

    //colisao com o jogaro1
    if (
        bola.x < jogador.x + jogador.largura && //se a bola.x estiver mais pra esquerda do q a ponta da direita do jogador 
        bola.x + bola.largura > jogador.x &&    //e tb e o lado direto da bola estiver estiver mais pra direita do q o lado esquerdo do jogador
        bola.y < jogador.y + jogador.altura &&  //e tb o bola.y estiver mais pra cima do q a parte de baixo do jogador
        bola.y + bola.altura > jogador.y        // e tb a parte de baixo da bola estiver mais pra baixo do que a parte de cima do jogador
    ) {
        bola.y = jogador.y - bola.altura
        bola.velocidadeY *= -1;
        bola.velocidadeX += bola.velocidadeX * 0.1 //aumentando a velocidade da bola em 10% toda vez q o jogador rebate
        bola.velocidadeY += bola.velocidadeY * 0.1
        console.log(bola.velocidadeX, bola.velocidadeY)
    }
    //colisao com o jogador 2
    if (
        bola.x < jogador2.x + jogador2.largura && //se a bola.x estiver mais pra esquerda do q a ponta da direita do jogador 
        bola.x + bola.largura > jogador2.x &&    //e tb e o lado direto da bola estiver estiver mais pra direita do q o lado esquerdo do jogador
        bola.y + bola.altura > jogador2.y &&  //e tb o bola.y estiver mais pra cima do q a parte de baixo do jogador
        bola.y < jogador2.y + jogador2.altura     // e tb a parte de baixo da bola estiver mais pra baixo do que a parte de cima do jogador
    ) {
        bola.y = jogador2.y + jogador2.altura
        bola.velocidadeY *= -1;
        bola.velocidadeX += bola.velocidadeX * 0.1
        bola.velocidadeY += bola.velocidadeY * 0.1
        console.log(bola.velocidadeX, bola.velocidadeY)

    }      
    
    // identificando pontuacao
    if (bola.y + bola.altura < 0){    //se a bola sair pra cima
        jogador.pontucao += 1
        // console.log(jogador.pontucao, jogador2.pontuacao)
        //resetando a bola
        bola.y = jogador2.y + jogador2.altura
        bola.x = jogador2.x + jogador2.largura/2 - bola.largura
        bola.velocidadeX = 0
        bola.velocidadeY = 0
        sacar = "jogador2"

    }
    if (bola.y > tela.height){ //se a bola sair pra baixo
        jogador2.pontuacao += 1
        // console.log(jogador.pontucao, jogador2.pontuacao,"aaaaaaaaa")
        //resetando a bola
        bola.y = jogador.y - bola.altura
        bola.x = jogador.x + jogador.largura/2 - bola.largura/2
        bola.velocidadeX = 0
        bola.velocidadeY = 0
        sacar = "jogador"
        
    }

    //sacar
    if (bola.velocidadeX == 0 && bola.velocidadeY == 0){
        if (sacar == "jogador"){
            bola.y = jogador.y - bola.altura
            bola.x = jogador.x + jogador.largura/2 - bola.largura/2

        }
        if (sacar == "jogador2"){
            bola.y = jogador2.y + jogador2.altura
            bola.x = jogador2.x + jogador2.largura/2 - bola.largura/2
        }
        if (teclas["w"] || teclas["ArrowUp"]){
            bola.velocidadeX = bola.velocidade_padrao
            bola.velocidadeY = bola.velocidade_padrao
        }

    }  
    
    ctx.font = "70px Verdana";  
    ctx.textAlign = "center";
    ctx.fillStyle = "Pink";
    ctx.fillText(jogador2.pontuacao ,tela.width/2 , tela.height*0.28);
    ctx.fillStyle = "LightBLue";
    ctx.fillText(jogador.pontucao ,tela.width/2, tela.height * 0.77);

    //---------------------------------desenhando jogador---------------------------------
    ctx.fillStyle = "LightBLue";  //faz tudo desenhado depois disso ser branco
    ctx.fillRect(      //desenha o jogador
        jogador.x,
        jogador.y,
        jogador.largura,
        jogador.altura
    );

    ctx.fillStyle = "Pink";  //faz tudo desenhado depois disso ser branco
    ctx.fillRect(      //desenha o jogador
        jogador2.x,
        jogador2.y,
        jogador2.largura,
        jogador2.altura
    );    

    //---------------------------------desenhando bola---------------------------------
    ctx.fillStyle = "green";
    ctx.fillRect(
        bola.x,
        bola.y,
        bola.largura,
        bola.altura
    );

    requestAnimationFrame(atualizar);  //faz repetir a funcao (while True)
}


document.addEventListener("keydown", (evento) => {  //addEventListener ele fica esperando acontecer algo (se oq aconteceu for"keydown",(pego o evento) e faz a funcao =>{ faz isso aqui})
    teclas[evento.key] = true;
});
document.addEventListener("keyup", (evento) => {
    teclas[evento.key] = false;
});


document.addEventListener("keydown", (evento) => { 
    // console.log(evento.key); //mostra no console quando no f12
});


tela.width = 800;
tela.height = 600;

atualizar()