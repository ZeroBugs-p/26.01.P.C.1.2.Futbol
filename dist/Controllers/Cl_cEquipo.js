import Cl_mEquipo from "../Models/Cl_mEquipo.js";
import Cl_vEquipo from "../Views/Cl_vEquipo.js";
import Cl_cPartido from "./Cl_cPartido.js";
export default class Cl_cEquipo {
    mEquipo = new Cl_mEquipo();
    vEquipo = new Cl_vEquipo();
    cPartido = new Cl_cPartido();
    constructor() {
        this.vEquipo.btProcesar1Partido.onclick = () => this.procesar1Partido();
    }
    procesar1Partido() {
        this.cPartido.procesarPartido((partido) => {
            if (partido) {
                this.mEquipo.procesarPartido(partido);
                this.vEquipo.reportar({ equipo: this.mEquipo, partido: partido });
            }
        });
    }
}
//# sourceMappingURL=Cl_cEquipo.js.map