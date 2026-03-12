export default class Cl_vPartido {
  inResultado: HTMLInputElement;
  btCancelar: HTMLButtonElement;
  btAceptar: HTMLButtonElement;
  vista: HTMLElement;

  constructor() {
    this.vista = document.getElementById("partido") as HTMLElement;
    this.inResultado = document.getElementById("partido_inResultado") as HTMLInputElement;
    this.btCancelar = document.getElementById("partido_btCancelar") as HTMLButtonElement;
    this.btAceptar = document.getElementById("partido_btAceptar") as HTMLButtonElement;
  }

  get resultado(): number {
    return +this.inResultado.value;
  }

  mostrar(): void {
    if (this.vista === null) return;
    
    this.inResultado.value = ""; 

    this.vista.hidden = false;
  }

  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}