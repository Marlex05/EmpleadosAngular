export interface IEmpleado{
  numEmpleado: number;
  nombre: string;
  correo: string;
  telefono: number;
  fechaNac: Date | null;
  sexo: 'Masculino' | 'Femenino' | ''
}
