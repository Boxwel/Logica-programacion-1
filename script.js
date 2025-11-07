const prompt = require("prompt-sync")();

let n1 = Number(prompt("Primer numero: "));
let n2 = Number(prompt("Segundo numero: "));
let n3 = Number(prompt("Tercer numero: "));

if (n1 === n2 && n2 === n3) {
    console.log("Numeros iguales: ", n1, n2, n3);
} else {
    let mayor, centro, menor;

    if (n1 >= n2 && n1 >= n3) {
        mayor = n1;
    } else if (n2 >= n1 && n2 >= n3) {
        mayor = n2;
    } else {
        mayor = n3;
    }

    if (n1 <= n2 && n1 <= n3) {
        menor = n1;
    } else if (n2 <= n1 && n2 <= n3) {
        menor = n2;
    } else {
        menor = n3;
    }

    if (n1 !== mayor && n1 !== menor) {
        centro = n1;
    } else if (n2 !== mayor && n2 !== menor) {
        centro = n2;
    } else {
        centro = n3;
    }

    console.log("De mayor a menor: " + mayor + " - " + centro + " - " + menor);
    console.log("De menor a mayor: " + menor + " - " + centro + " - " + mayor);
}
