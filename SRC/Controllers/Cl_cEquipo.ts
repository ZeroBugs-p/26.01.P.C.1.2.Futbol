import Cl_mEquipo from "../Models/Cl_mEquipo.js";
import Cl_vEquipo from "../Views/Cl_vEquipo.js";
import Cl_cPartido from "./Cl_cPartido.js";

export default class Cl_cEquipo {
  private mEquipo: Cl_mEquipo = new Cl_mEquipo();
  private vEquipo: Cl_vEquipo = new Cl_vEquipo();
  
  private cPartido: Cl_cPartido = new Cl_cPartido(); 

  constructor() {
    this.vEquipo.btProcesar1Partido.onclick = () => this.procesar1Partido();
  }

  procesar1Partido(): void {
    this.cPartido.procesarPartido((partido) => {
      if (partido) {
        this.mEquipo.procesarPartido(partido);
        this.vEquipo.reportar({ equipo: this.mEquipo, partido: partido });
      }
    });
  }
}
