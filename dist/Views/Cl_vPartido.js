export default class Cl_vPartido {
    inResultado;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("partido");
        this.inResultado = document.getElementById("partido_inResultado");
        this.btCancelar = document.getElementById("partido_btCancelar");
        this.btAceptar = document.getElementById("partido_btAceptar");
    }
    get resultado() {
        return +this.inResultado.value;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.inResultado.value = "";
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vPartido.js.map