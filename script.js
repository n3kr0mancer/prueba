document.addEventListener('DOMContentLoaded', () => {
    const quizContainer = document.getElementById('quiz-container');
    const resultadoContainer = document.getElementById('resultado-container');
    const submitBtn = document.getElementById('submit-btn');

    let preguntas = [];

    // Función para mezclar un array (algoritmo de Fisher-Yates)
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    // Cargar preguntas desde el archivo txt
    fetch('preguntas.txt')
        .then(response => response.text())
        .then(text => {
            const bloques = text.trim().split('\n\n');
            preguntas = bloques.map(bloque => {
                const lineas = bloque.split('\n');
                const pregunta = lineas[0];
                const correcta = lineas[1];
                const opciones = lineas.slice(1);
                return { pregunta, opciones, correcta };
            });

            // Mezclar preguntas
            shuffleArray(preguntas);
            mostrarQuiz();
        });

    // Mostrar el quiz en la página
    function mostrarQuiz() {
        quizContainer.innerHTML = '';
        preguntas.forEach((item, index) => {
            const preguntaDiv = document.createElement('div');
            preguntaDiv.classList.add('pregunta');

            const preguntaTitulo = document.createElement('h3');
            preguntaTitulo.innerText = `${index + 1}. ${item.pregunta}`;
            preguntaDiv.appendChild(preguntaTitulo);

            const opcionesLista = document.createElement('ul');
            opcionesLista.classList.add('opciones');

            // Mezclar opciones de respuesta
            const opcionesMezcladas = [...item.opciones];
            shuffleArray(opcionesMezcladas);

            opcionesMezcladas.forEach(opcion => {
                const li = document.createElement('li');
                const input = document.createElement('input');
                input.type = 'radio';
                input.name = `pregunta-${index}`;
                input.value = opcion;
                li.appendChild(input);

                const label = document.createElement('label');
                label.innerText = opcion;
                li.appendChild(label);

                opcionesLista.appendChild(li);
            });

            preguntaDiv.appendChild(opcionesLista);
            quizContainer.appendChild(preguntaDiv);
        });
    }

    // Calcular y mostrar el resultado
    submitBtn.addEventListener('click', () => {
        let puntuacion = 0;
        preguntas.forEach((item, index) => {
            const selector = `input[name="pregunta-${index}"]:checked`;
            const opcionSeleccionada = document.querySelector(selector);

            if (opcionSeleccionada && opcionSeleccionada.value === item.correcta) {
                puntuacion++;
            }
        });

        resultadoContainer.innerText = `Tu puntuación es: ${puntuacion} de ${preguntas.length}`;
        submitBtn.disabled = true; // Deshabilitar el botón después de enviar
    });
});
