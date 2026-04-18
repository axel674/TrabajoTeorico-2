////////// EJERCICIO ARRAY ///////


/* Ejercicio 1: Acceder y modificar elementos
Crea un array llamado frutas con los valores "manzana", "banana" y 
"pera". Cambia el valor "banana" por "naranja" y muestra el array por 
consola.
*/

let frutas = ["manzana", "banana","pera"];
frutas[1] = "naranja";
console.log(frutas);

/*
Ejercicio 2: Métodos push y pop
Crea un array numeros con los valores 1, 2 y 3. Agrega el número 4 al 
final y luego elimina el último elemento. Muestra el array final por 
consola.
*/
let arrayNumeros =  [1,2,3];
arrayNumeros.push(4);
arrayNumeros.pop();
console.log(arrayNumeros);

/*
Ejercicio 3: Concatenar arrays
Crea dos arrays: animales1 con "perro" y "gato", y animales2 con 
"loro" y "pez". Une ambos arrays en uno solo llamado animales y 
muéstralo por consola.
*/

let animales1 = ["perro", "gato"];
let animales2 = ["loro", "pez"];
let animales = animales1.concat(animales2);
console.log(animales);

/*
Ejercicio 4: Dar vuelta un array
Crea un array numeros con los valores 1, 2, 3, 4, 5. Usa un método 
para invertir el orden de los elementos y muestra el resultado por 
consola.
*/
let array = [1,2,3,4,5];
array.reverse();
console.log(array);

/*
Ejercicio 5: Extraer una parte de un array
Crea un array colores con "rojo", "verde", "azul", "amarillo", 
"violeta". Usa slice para obtener un nuevo array con los elementos del 
índice 1 al 3 (sin incluir el 3) y muéstralo por consola.
*/
let colores = ["rojo","verde","azul","amarillo","violeta"];
let seleccion = colores.slice(1,3);
console.log(seleccion);

/*
Ejercicio 6: Recorrer un array y crear uno nuevo
Crea un array edades con los valores 10, 15, 20, 25. Usa map para 
crear un nuevo array llamado mayores que contenga true si la edad es 
mayor o igual a 18, y false si no. Muestra el resultado por consola.
*/
let edades = [10,15,20,25];
let mayores = edades.map(e => e >= 18);
console.log(mayores);

/*

Ejercicio 7: mostrar el doble de cada elemento de un array (forEach)
Crea un array numeros con los valores 2, 4, 6, 8. Usa forEach para 
mostrar el doble de cada número por consola.
*/
const numeros7 = [2,4,6,8];
numeros7.forEach(function(num) {
console.log(num * 2);
});