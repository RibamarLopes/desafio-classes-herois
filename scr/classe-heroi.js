class heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }
    atacar() {
        let ataque = ""
        if (this.tipo == "mago") {
            ataque = "usou magia"
        } else if (this.tipo == "guerreiro") {
            ataque = "usou espada"
        } else if (this.tipo == "monge") {
            ataque = "usou artes marciais"
        } else if (this.tipo == "ninja") {
            ataque = "usou shuriken"
        }
        console.log(`O ${this.nome} da classe ${this.tipo} ${ataque}`)
    }
}

let heroi1 = new heroi("Gandalf", 100, "mago")
let heroi2 = new heroi("Aragorn", 35, "guerreiro")
let heroi3 = new heroi("Master Oogway", 70, "monge")
let heroi4 = new heroi("Naruto", 16, "ninja")

heroi1.atacar()
heroi2.atacar()
heroi3.atacar()
heroi4.atacar()