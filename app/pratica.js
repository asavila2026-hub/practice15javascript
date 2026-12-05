/**
 * ejercicio 1
 * Comprueba si una edad almacenada en una variable es mayor de edad,es decir,que su valor sea mayor de 18
 * si es asi imprime el texto eres mayor de edad .En caso contrario no eres mayor de edad
 */
/*
let edad=Number(prompt("--INGRESE SU EDAD--"));
if(edad>=18){
    console.log("Erer mayor de edad");
}else{
    console.log("No eres mayor de edad");
}
*/
/**Ejercicio 2
 * Dada una nota alamcendad en una variable,imprime su equivalente :mayor o igual a 0,pero menor que 5,Suspenso
 * mayor o =5,pero menor que 6, SUFICIENTE
 * mayor o =6,pero menor que 7, BIEN
 * mayor o =7,pero menor que 9,NOTABLE
 * mayor o =9,pero menor o=10,SOBRESALIENTE
 * en cualquier otro caso imprimir el texto NOTA NO VALIDA
 
let Notas=Number(prompt("Ingrese una nota"));
if(Notas>=0 && Notas<=5){
    console.log("SUSPENSO");
}else if(Notas>=5 && Notas<=6){
    console.log("SUFICIENTE");
}else if(Notas>=6 && Notas<=7){
    console.log("BIEN");
}else if(Notas>=7 && Notas<=9){
    console.log("NOTABLE");
}else if(Notas>=9 && Notas<=10){
    console.log("SOBRESALIENTE");
}else{
    console.log("NOTA NO VALIDA");
}
    /*
/**
 * Una con un nombre y otra con un apellido .Primero se ah de comprovar el nombre si es igual a daniel
 * se comprueba el apellido si es =a ramos,se imprime por pantalla el texto nombre y apellido correctos
 * .en caso el nombre sea daniel ,pero el apellido no sea ramos ,se imprime por pantalla el texto apellido incorrecto .En caso el nombre no sea daniel se imprime por pantalla el texto usuario desconocido
 * 
 */
/*
let nombre=prompt("Ingrese su nombre");
let apellido=prompt("Ingrese su apellido");
if(nombre==="daniel"){
    if(apellido==="ramos"){
        console.log("Nombre y apellido correctos");
    }else{
        console.log("Ap
    ellido incorrecto");
    }
}else{
    console.log("Usuario desconocido");
}
    */
/**
 * Dada una lista con diferenstes notas,se debe imprimir la mas baja y la mas alta.
 * notas igual
 * [4.5,9,3.2,1.5,6.4,7.2]
 */
let notas=[4.5,9,3.2,1.5,6.4,7.2];
let baja=notas[0];
let alta=notas[0];
for(let i=0;i<notas.length;i++){
    if(notas[i]<baja){
        baja=notas[i];
    }else if(notas[i]>alta){
        alta=notas[i];
    }  
}
console.log("La nota mas baja es: "+baja);
console.log("La nota mas alta es: "+alta);   
