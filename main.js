let temperatura;
let valido = false;

do {
    temperatura = prompt("Ingresa la temperatura en grados Celsius:");

    // hace la validación
    if (temperatura == temperatura * 1) {
        valido = true;
        temperatura = temperatura * 1; // se convierte a número
    } else {
        console.log("Error: Debes ingresar un número válido.");
    }

} while (!valido);

// Conversiones
let kelvin = temperatura + 273.15;
let fahrenheit = (temperatura * 9 / 5) + 32;

console.log("Grados Kelvin: " + kelvin);
console.log("Grados Fahrenheit: " + fahrenheit);