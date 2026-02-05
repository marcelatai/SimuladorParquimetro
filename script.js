class Parquimetro {

    constructor(){

    }
    
    calcular() {
        const valor = parseFloat(document.getElementById("valorInput").value);

        if (isNaN(valor) || valor < 1.0) {
            this.exibirResultado("Valor insuficiente");
            this.limparCampo();
            return;
        }

        let tempo = 0;
        let valorBase = 0;

        if (valor >= 3.0) {
            tempo = 120;
            valorBase = 3.0;
        } else if (valor >= 1.75) {
            tempo = 60;
            valorBase = 1.75;
        } else if (valor >= 1.0) {
            tempo = 30;
            valorBase = 1.0;
        }

        const troco = (valor - valorBase).toFixed(2);

        const mensagem =
            `Tempo: ${tempo} minutos  Troco: R$ ${troco}`;

        this.exibirResultado(mensagem);

        this.limparCampo();
    }

    exibirResultado(mensagem){
        document.getElementById("resultado").textContent = mensagem;
    }

    limparCampo() {
        document.getElementById("valorInput").value = '';
    }
}

const parquimetro = new Parquimetro();
