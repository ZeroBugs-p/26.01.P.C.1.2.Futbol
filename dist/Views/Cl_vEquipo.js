export default class Cl_vEquipo {
    btProcesar1Partido;
    lblPorcentajeGanados;
    lblGanados;
    lblPerdidos;
    constructor() {
        this.btProcesar1Partido = document.getElementById("body_btProcesar1Partido");
        this.lblPorcentajeGanados = document.getElementById("body_lblPorcentajeGanados");
        this.lblGanados = document.getElementById("body_lblGanados");
        this.lblPerdidos = document.getElementById("body_lblPerdidos");
    }
    reportar({ equipo, partido, }) {
        let porcentaje = equipo.porcentajeGanador();
        this.lblPorcentajeGanados.innerHTML = `Ganaste el ${Number(porcentaje).toFixed(2)}% de los juegos`;
        this.lblGanados.innerHTML = equipo.contaGanador().toString();
        this.lblPerdidos.innerHTML = equipo.contaPerdidas().toString();
    }
}
//# sourceMappingURL=Cl_vEquipo.js.map