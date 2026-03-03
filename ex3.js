// Jiménez Jiménez Cony Mabel ID: 4963 - TDSM4A
// Exercise 3: Interactive Counter Menu

/*
Primero, se inicializa un contador en 0. Luego, se utiliza un bucle do-while para mostrar un menú interactivo al usuario.
El menú presenta tres opciones: incrementar el contador, decrementar el contador o salir del programa. El usuario ingresa su elección, que se convierte a un número entero.
Dependiendo de la elección del usuario, el programa incrementa o decrementa el contador, o muestra un mensaje de salida. Si el usuario ingresa una opción no válida, 
se muestra un mensaje de error. El bucle continúa ejecutándose hasta que el usuario decide salir del programa.
*/

let counter = 0;

do {
    let userInput = prompt(`Counter value: ${counter}\nMenu:\n[1] Increment counter\n[2] Decrement counter\n[3] Exit\nPlease enter your choice [1-3]:`);
    let choice = parseInt(userInput);  
    
    switch (choice) {
        case 1:
            counter++;
            break;
        case 2:
            counter--;
            break;
        case 3:
            alert("Exiting the program.");
            break;
        default:
            alert("Invalid choice. Please enter 1, 2, or 3.");
    }
} while (true);