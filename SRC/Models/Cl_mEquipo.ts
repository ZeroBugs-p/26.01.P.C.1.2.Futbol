import Cl_mPartido from "./Cl_mPartido.js";

export default class Cl_mEquipo {
    private contJuegos: number;
    private contGanador: number;
    private perdidas: number;

    constructor() {
        this.contJuegos = 0;
        this.contGanador = 0;
        this.perdidas = 0;
    }

    procesarPartido(e: Cl_mPartido) {
        this.contJuegos++;
        if(e.resultado == 1) {
            this.contGanador++;
        } else if(e.resultado == 0) {
            this.perdidas++;
        }
    }

    contaJuegos(){
        return this.contJuegos;
    }

    contaGanador(){
        return this.contGanador;
    }

    contaPerdidas(){
        return this.perdidas;
    }

    porcentajeGanador():number{
        if(this.contJuegos > 0) {
            return (this.contGanador / this.contJuegos) * 100;
        } else {
            return 0;
        }
    }
}