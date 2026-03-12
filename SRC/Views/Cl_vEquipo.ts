import Cl_mPartido from "../Models/Cl_mPartido.js";
import Cl_mEquipo from "../Models/Cl_mEquipo.js";

export default class Cl_vEquipo {
  btProcesar1Partido: HTMLButtonElement;
  lblPorcentajeGanados: HTMLElement;
  lblGanados: HTMLElement;
  lblPerdidos: HTMLElement;

  constructor() {
    this.btProcesar1Partido = document.getElementById(
      "body_btProcesar1Partido"
    ) as HTMLButtonElement;
  
    this.lblPorcentajeGanados = document.getElementById(
      "body_lblPorcentajeGanados"
    ) as HTMLElement;

    
    this.lblGanados = document.getElementById(
      "body_lblGanados") as HTMLElement;


    this.lblPerdidos = document.getElementById(
      "body_lblPerdidos") as HTMLElement;
  }

  reportar({
    equipo,
    partido,
  }: {
    equipo: Cl_mEquipo;
    partido: Cl_mPartido;
  }): void {

    let porcentaje = equipo.porcentajeGanador();

    this.lblPorcentajeGanados!.innerHTML = `Ganaste el ${Number(porcentaje).toFixed(2)}% de los juegos`;
    
    this.lblGanados!.innerHTML = equipo.contaGanador().toString();

    
    this.lblPerdidos!.innerHTML = equipo.contaPerdidas().toString();
  }
}