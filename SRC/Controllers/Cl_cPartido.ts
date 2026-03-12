import Cl_mPartido from "../Models/Cl_mPartido.js";
import Cl_vPartido from "../Views/Cl_vPartido.js";

export default class Cl_cPartido {
    private vista = new Cl_vPartido();
    private callback: ((partido: Cl_mPartido | null) => void) | null = null;

    constructor() {
        this.vista.btCancelar.onclick = () => this.btCancelarOnClick();
        this.vista.btAceptar.onclick = () => this.btAceptarOnClick();
    }

    procesarPartido(callback: (partido: Cl_mPartido | null) => void) {
        this.callback = callback;
        this.vista.mostrar();
    }

    btCancelarOnClick() {
        this.vista.ocultar();
        if (this.callback) this.callback(null);
    }

    btAceptarOnClick() {
        this.vista.ocultar();
        if (this.callback) {
            this.callback(new Cl_mPartido(this.vista.resultado));
        }
    }
}