export interface ClienteBase{
    cliente: ClienteModel;
    usuario: UsuarioModel;
    vehiculo: VehiculoModel;
    mecanico: MecanicoModel;
    citaServicio: CitaServicioModel;
}

export interface ClienteModel{
    nombres: string;
    apellidos: string;
    documento: string;
    correo: string;
    celular: string;
    presupuestoMaximo: string;
}

export interface UsuarioModel{
    usuario1: string;
    contrasenia: string;
}

export interface VehiculoModel{
    placa: string;
    marca: string;
    modelo: string;
    año: string;
    color: string;
}

export interface MecanicoModel{
    nombre: string;
    apellidos: string;
    especialidad: string;
    estado: number;
}

export interface CitaServicioModel{
    fechaSolicitud: string;
    fechaProgramada: string;
    estado: number;
}

// export interface FacturaModel{
//     fechaEmision: string;
//     subtotal: number;
//     iva: number;
//     total: number;
//     alertaPresupuesto: number;
// }

// export interface FotografiaVehiculoModel{
//     foto: string;
//     fechaCarga: string;    
// }

// export interface RepuestoModel{
//     nombre: string;
//     precioUnitario: number;
// }

// export interface RepuestoEvaluacionModel{
//     evaluacionId: number;
//     repuestoId: number;
//     cantidad: number;
//     cambioAdicional: number
// }