import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Registro } from './registro/registro';
import { Listado } from './listado/listado';
import { IEmpleado } from './interfaces/empleado';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Registro, Listado],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  nuevo: IEmpleado = {numEmpleado: 0, nombre: '', correo: '' , telefono: 0, fechaNac: null, sexo: ''};

  empleados: IEmpleado[] = [
    {numEmpleado: 1, nombre:'Eduardo Contreras', correo: 'eduardo@gmailcom',telefono:477837465, fechaNac: new Date('2000-03-12'), sexo:'Masculino'},
    {numEmpleado: 2, nombre:'Ana Torres', correo: 'ana@gmailcom',telefono:477093615, fechaNac: new Date('2003-02-10'), sexo:'Femenino'},
    {numEmpleado: 3, nombre:'Diana Medina', correo: 'diana@gmailcom',telefono:478937482, fechaNac: new Date('2002-06-03'), sexo:'Femenino'},
    {numEmpleado: 4, nombre:'Fernando Platas', correo: 'fernando@gmailcom',telefono:4770293847, fechaNac: new Date('2006-04-07'), sexo:'Masculino'},

  ];

}
