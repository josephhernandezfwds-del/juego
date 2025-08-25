const todasLasCasillas = document.querySelectorAll('.casilla');
const botonReiniciar = document.getElementById('reiniciar');
const vicsX = document.getElementById("vicsX")
const vicsO = document.getElementById("vicsO")
const emp = document.getElementById("emp")
const puntuacion = document.getElementById("puntuacion")
const dif = document.getElementById("dif")


let contadorVictoriasX = 0
vicsX.textContent = contadorVictoriasX
puntuacion.appendChild(vicsX)
let contadorVictoriasO = 0;
vicsO.textContent = contadorVictoriasO;
let dificultadJuego = null
const arregloCasillas = Array.from(todasLasCasillas);
arregloCasillas.forEach(casilla => {
    casilla.addEventListener('click', () => {
        if (!dificultadJuego) {
            alert('Por favor, selecciona un nivel de dificultad antes de jugar.');
            return;
        }
        if (casilla.textContent === '') {
            casilla.textContent = 'X';
            const ganador = validarGanador();
            if (ganador) {
                alert(`¡Ganador: ${ganador}!`);
                return;
            }
            if (dificultadJuego === "facil") {
                jugarAzarO()
            } else if (dificultadJuego === "dificil") {
                jugarEstrategicoO();
            }
            const ganadorComputadora = validarGanador();
            if (ganadorComputadora) {
                alert(`¡Ganador: ${ganadorComputadora}!`);
                return;
            }
            validarEmpate();
        }
    });
});
function reiniciarPartida() {
    arregloCasillas.forEach(casilla => casilla.textContent = ''); 3
    jugadorActual = 1; // Reiniciar al jugador 1
    console.log("Partida reiniciada. Turno del jugador " + jugadorActual);
    actualizarEstadisticas(); // Actualizar estadísticas visuales
}

botonReiniciar.addEventListener('click', () => {
    reiniciarPartida();
});


function actualizarEstadisticas(params) {

}

/*
    Contar los empates
    Agregar una dificultad para que se juegue o con la maquina (aleatorio) o lo de la IA
*/


function jugarAzarO() {
    const casillasVacias = arregloCasillas.filter(casilla => casilla.textContent === '');
    if (casillasVacias.length > 0) {
        const casillaAleatoria = casillasVacias[Math.floor(Math.random() * casillasVacias.length)];
        casillaAleatoria.textContent = 'O';
    } else {
        console.log('No hay casillas disponibles para jugar.');
    }
}

function jugarEstrategicoO() {
    // Priorizar ganar si es posible
    for (const [a, b, c] of combinacionesGanadoras) {
        if (
            arregloCasillas[a].textContent === 'O' &&
            arregloCasillas[b].textContent === 'O' &&
            arregloCasillas[c].textContent === ''
        ) {
            arregloCasillas[c].textContent = 'O';
            return;
        }
        if (
            arregloCasillas[a].textContent === 'O' &&
            arregloCasillas[c].textContent === 'O' &&
            arregloCasillas[b].textContent === ''
        ) {
            arregloCasillas[b].textContent = 'O';
            return;
        }
        if (
            arregloCasillas[b].textContent === 'O' &&
            arregloCasillas[c].textContent === 'O' &&
            arregloCasillas[a].textContent === ''
        ) {
            arregloCasillas[a].textContent = 'O';
            return;
        }
    }

    // Bloquear al jugador si está a punto de ganar
    for (const [a, b, c] of combinacionesGanadoras) {
        if (
            arregloCasillas[a].textContent === 'X' &&
            arregloCasillas[b].textContent === 'X' &&
            arregloCasillas[c].textContent === ''
        ) {
            arregloCasillas[c].textContent = 'O';
            return;
        }
        if (
            arregloCasillas[a].textContent === 'X' &&
            arregloCasillas[c].textContent === 'X' &&
            arregloCasillas[b].textContent === ''
        ) {
            arregloCasillas[b].textContent = 'O';
            return;
        }
        if (
            arregloCasillas[b].textContent === 'X' &&
            arregloCasillas[c].textContent === 'X' &&
            arregloCasillas[a].textContent === ''
        ) {
            arregloCasillas[a].textContent = 'O';
            return;
        }
    }

    // Elegir el centro si está disponible
    if (arregloCasillas[4].textContent === '') {
        arregloCasillas[4].textContent = 'O';
        return;
    }

    // Elegir una esquina si está disponible
    const esquinas = [0, 2, 6, 8];
    for (const esquina of esquinas) {
        if (arregloCasillas[esquina].textContent === '') {
            arregloCasillas[esquina].textContent = 'O';
            return;
        }
    }

    // Jugar al azar si no hay otra opción
    jugarAzarO();
}

function incrementarVictoriasO() {
    contadorVictoriasO++;
    vicsO.textContent = contadorVictoriasO;
}

function validarGanador() {
    combinacionesGanadoras = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Filas
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columnas
        [0, 4, 8], [2, 4, 6]            // Diagonales
    ];
    for (let i = 0; i < combinacionesGanadoras.length; i++) {
        const [a, b, c] = combinacionesGanadoras[i];
        if (
            arregloCasillas[a].textContent !== '' &&
            arregloCasillas[a].textContent === arregloCasillas[b].textContent &&
            arregloCasillas[a].textContent === arregloCasillas[c].textContent
        ) {
            console.log(`¡Ganador encontrado: ${arregloCasillas[a].textContent}!`);
            if (arregloCasillas[a].textContent === "X") {
                contadorVictoriasX++;
                vicsX.textContent = contadorVictoriasX;
            } else if (arregloCasillas[a].textContent === "O") {
                incrementarVictoriasO();
            }
            return arregloCasillas[a].textContent; // Retorna el ganador ('X' o 'O')
        }
    }
}

let contadorEmpates = 0;
const empatesElemento = document.getElementById('emp');
empatesElemento.textContent = contadorEmpates;
function validarEmpate() {
    const todasLlenas = arregloCasillas.every(casilla => casilla.textContent !== '');
    if (todasLlenas) {
        alert('¡Es un empate!');
        contadorEmpates++
        empatesElemento.textContent = contadorEmpates;
        reiniciarPartida();

    }
}

/*
 Va a tener dos botones.

 1- Facil

 2-Dificil 

  Hacer una validacion que segun el boton que se haya tocado, ejecutar la maquina como random o como
*/

const botonFacil = document.getElementById('botonFacil');
const botonDificil = document.getElementById('botonDificil');

botonFacil.addEventListener("click", function () {
    dificultadJuego = "facil"
    console.log("Estás jugando en fácil");
    console.log(dificultadJuego);

})
arregloCasillas.forEach(casilla => {
    casilla.addEventListener('click', () => {
        if (!dificultadJuego) {
            alert('Por favor, selecciona un nivel de dificultad antes de jugar.');
            return;
        }
        if (casilla.textContent === '') {
            casilla.textContent = 'X';
            const ganador = validarGanador();
            if (ganador) {
                alert(`¡Ganador: ${ganador}!`);
                return;
            }
            const ganadorComputadora = validarGanador();
            if (ganadorComputadora) {
                alert(`¡Ganador: ${ganadorComputadora}!`);
                return;
            }
            validarEmpate();
        }
    });
});
botonDificil.addEventListener("click", function () {
    dificultadJuego = "dificil";
    console.log("Estás jugando en difícil");
    console.log(dificultadJuego);
});



