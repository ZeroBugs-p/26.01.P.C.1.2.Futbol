export default class Cl_mPartido {
    private _resultado: number;

    constructor(resultado: number) {
        this._resultado = resultado;
    }
    set resultado(value: number) {
        this._resultado = value;
    }
    get resultado() {
         return this._resultado;
        }
    }