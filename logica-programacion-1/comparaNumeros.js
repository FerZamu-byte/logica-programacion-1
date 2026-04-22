// Solicitar 3 números al usuario
let n1 = Number(prompt("Ingresa el primer número:"));
let n2 = Number(prompt("Ingresa el segundo número:"));
let n3 = Number(prompt("Ingresa el tercer número:"));

// Guardarlos en una lista
let numeros = [n1, n2, n3];

// Verificar si todos son iguales
if (n1 === n2 && n2 === n3) {
    console.log("Todos los números son iguales");
} else {
    // Encontrar mayor, medio y menor manualmente
    let mayor;
    let medio;
    let menor; 

    if (n1 >= n2 && n1 >= n3) {
        mayor = n1;
        if (n2 >= n3) {
            medio = n2;
            menor = n3;
        } else {
            medio = n3;
            menor = n2;
        }
    } else if (n2 >= n1 && n2 >= n3) {
        mayor = n2;
        if (n1 >= n3) {
            medio = n1;
            menor = n3;
        } else {
            medio = n3;
            menor = n1;
        }
    } else {
        mayor = n3;
        if (n1 >= n2) {
            medio = n1;
            menor = n2;
        } else {
            medio = n2;
            menor = n1;
        }
    }

    // Mostrar resultados
    console.log("De mayor a menor:", mayor, medio, menor);
    console.log("De menor a mayor:", menor, medio, mayor);
}