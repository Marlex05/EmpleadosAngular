import { Component, Input } from '@angular/core';
import { IEmpleado } from '../interfaces/empleado';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-listado',
  imports: [DatePipe],
  templateUrl: './listado.html',
  styleUrl: './listado.css',
})
export class Listado {
  @Input() empleados: IEmpleado[] = [];

  eliminar(numEmpleado: number) {
    const indice = this.empleados.findIndex(
      e => e.numEmpleado === numEmpleado
    );

    if(indice !== -1){
      this.empleados.splice(indice,1);
    }
  }
}
