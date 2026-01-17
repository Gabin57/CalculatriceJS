// --- LOGIQUE CALCULATRICE (À VOUS DE JOUER !) ---

// Variables d'état
let currentOperand = '';
let previousOperand = '';
let operation = undefined;

// TODO: Sélectionnez les éléments du DOM ici
// const currentOperandTextElement = ...

function clearDisplay() {
    // TODO: Implémenter la fonction pour tout effacer
}

function deleteDigit() {
    // TODO: Implémenter la fonction pour effacer le dernier chiffre
}

function appendNumber(number) {
    // TODO: Implémenter l'ajout d'un chiffre
    // Astuce: attention aux points décimaux multiples
}

function chooseOperation(op) {
    // TODO: Gérer le choix d'une opération (+, -, *, /)
}

function compute() {
    // TODO: Calculer le résultat en fonction de l'opération choisie
}

function updateDisplay() {
    // TODO: Mettre à jour l'écran avec les valeurs actuelles
}

// --- LOGIQUE D'AFFICHAGE DES TODO (NE PAS TOUCHER) ---
async function loadTodos() {
    const todoContainer = document.getElementById('todo-container');
    try {
        const response = await fetch('TODO.md');
        if (!response.ok) throw new Error('Impossible de charger TODO.md');

        const text = await response.text();
        const lines = text.split('\n');
        let html = '<ul>';

        lines.forEach(line => {
            const trimmed = line.trim();
            if (trimmed.startsWith('- [ ]')) {
                html += `<li>${trimmed.replace('- [ ]', '').trim()}</li>`;
            } else if (trimmed.startsWith('- [x]')) {
                html += `<li class="todo-done">${trimmed.replace('- [x]', '').trim()}</li>`;
            }
        });

        html += '</ul>';
        todoContainer.innerHTML = html;
    } catch (error) {
        todoContainer.innerHTML = 'Erreur : Impossible de charger la liste des tâches (nécessite un serveur local type Live Server).';
        console.error(error);
    }
}

// Lancement
loadTodos();
