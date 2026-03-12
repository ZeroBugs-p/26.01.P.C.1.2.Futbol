export default class Cl_mEquipo {
    contJuegos;
    contGanador;
    perdidas;
    constructor() {
        this.contJuegos = 0;
        this.contGanador = 0;
        this.perdidas = 0;
    }
    procesarPartido(e) {
        this.contJuegos++;
        if (e.resultado == 1) {
            this.contGanador++;
        }
        else if (e.resultado == 0) {
            this.perdidas++;
        }
    }
    contaJuegos() {
        return this.contJuegos;
    }
    contaGanador() {
        return this.contGanador;
    }
    contaPerdidas() {
        return this.perdidas;
    }
    porcentajeGanador() {
        if (this.contJuegos > 0) {
            return (this.contGanador / this.contJuegos) * 100;
        }
        else {
            return 0;
        }
    }
}
//# sourceMappingURL=Cl_mEquipo.js.map