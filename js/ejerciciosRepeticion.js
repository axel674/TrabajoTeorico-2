/////////// EJERCICIOS REPETICION ////////
// Ejercicio 1
// Utiliza un for para mostrar por consola los números del 1 al 5.
for (let i=1;i<=5;i++){
    
    console.log(i);
}

// Ejercicio 2: while
// Usa un while para mostrar por consola los números del 5 al 1 (en orden descendente).
let contador = 5;
while(contador >= 1){
    console.log(contador);
    contador--;
}

// Ejercicio 3: Usa un do...while para mostrar por consola los números del 1 al 3.
let x = 1; // Inicialización

do {
  console.log(x);
  x++; // Actualización (incremento)
} while (x <= 3); // Condición

// Ejercicio 4:
// Crea un array animales con "perro", "gato" y "loro". Usa for...of para mostrar cada animal por consola.
const animales = ["perro","gato","loro"];
for(let animal of animales){
    console.log(animal);
}
