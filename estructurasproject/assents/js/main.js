/**
 * Estructura de control simples 
 */

const edad = 20;

if (edad >= 18){
    document.getElementById('test').innerHTML = 'Eres mayor de edad.';

}

/**
 * Estructuras de contro doble 
 * Ejmplo numero 1
 */
if (edad >= 18){
    document.getElementById('test').innerHTML = ' <br>Eres mayor de edad.';
}

else {
    document.getElementById('test').innerHTML = ' <br>Si eres menor de edad .';
}

/**
 * Estructuras de contro doble 
 * Ejmplo numero 2
 */

const hora = new Date().getHours();
let  saludo;

if (hora < 18){
    saludo = 'buenas tardes';
}
else {
    saludo = 'buenas noches';     
}
document.getElementById('test2').innerHTML = `<br>${saludo}`;

/**
 * Estructura de control multiple 
 */
const dia = new Date().getDay();
let diasemana;
 switch (dia){
    case 0:
        diasemana = 'domingo';
        break;
    case 1:
        diasemana = 'lunes';
        break;
    case 2:
        diasemana = 'martes';
        break;
    case 3:
        diasemana = 'miercoles';
        break;
    case 4:
        diasemana = 'jueves ';
        break;
    case 5:
        diasemana = 'viernes';
        break;
    case 6:
        diasemana = 'sabado';
        break;
    default:
        diasemana  = 'dia no valido'

 }
 document.getElementById('test3').innerHTML = `<br> hoy es ${diasemana}`;





