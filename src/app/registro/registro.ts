import { Component, Input } from '@angular/core';
import { IEmpleado } from '../interfaces/empleado';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro',
  imports: [FormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  @Input() empleados: IEmpleado[] = [];

  nuevo: IEmpleado = {numEmpleado: 0, nombre: '', correo: '' , telefono: 0, fechaNac: null, sexo: ''};


  agregar(event: any){
    //validaciones
    if(this.nuevo.numEmpleado <= 0 || this.nuevo.nombre.trim() === '' || this.nuevo.correo.trim() === '' || this.nuevo.telefono.toString().trim() === '' || this.nuevo.fechaNac!.toString().trim() === ''|| this.nuevo.sexo.toString().trim() === '' ){
      alert('Por favor, complete todos los campos correctamente.');
      return;
    }

    this.empleados.push(this.nuevo);
    this.nuevo = {numEmpleado: 0, nombre: '', correo: '' , telefono: 0, fechaNac: null, sexo: ''};
  }
}
