class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque = "";

        if (this.tipo === "mago")
            ataque = "bola de fogo";
        else if (this.tipo === "guerreiro")
            ataque = "Martelo da justiça";

        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

const heroi1 = new Heroi("Diego", 20, "mago");
heroi1.atacar();

const heroi2 = new Heroi("João", 25, "guerreiro");
heroi2.atacar();