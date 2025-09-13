class MagicNumbers {


    constructor() {
        this.secretNumber  = this.generateRandomNumber();
        this.attempts  = 0;
        this.maxAttempts  = 10;
        this.numberAttempted  = [];
        this.gameActive  = true;
        
        this.initializeElements();
        this.setupEventListeners();
        this.updateDisplay();
    }

    //Inicializacion de elementos | html-js
    initializeElements(){
        this.numberInput = document.getElementById('number-input');
        this.submitBtn = document.getElementById('submit-btn');
        this.feedback = document.getElementById('feedback');
        this.remainingAttempts = document.getElementById('remaining-attempts');
        this.currentAttempt = document.getElementById('current-attempt');
        this.attemptsHistory = document.getElementById('attempts-history');
        this.attemptsList = document.getElementById('attempts-list');
        this.gameOverSection = document.getElementById('game-over-section');
        this.playAgainBtn = document.getElementById('play-again-btn');
        this.gameOverInfo = document.getElementById('game-over-info');
        this.correctNumberDisplay = document.getElementById('correct-number');
    }

    //Configuracion de eventos click, Enter, keypress...
    setupEventListeners(){
        this.submitBtn.addEventListener('click', ()=> this.processAttemps());
        this.numberInput.addEventListener('keypress', (e)=>{
            if(e.key == 'Enter'){
                this.processAttemps();
            }
        })
        this.playAgainBtn.addEventListener('click', ()=> this.restartGame());
        this.numberInput.addEventListener('input', (e)=>{
            let value = parseInt(e.target.value);
            if(value < 1) e.target.value = 1;
            if(value > 100) e.target.value = 100;
        });
    }

    //Logica de intentos
    updateDisplay(){
        this.remainingAttempts.textContent = this.maxAttempts - this.attempts;
        this.currentAttempt.textContent = this.attempts + 1;
    }

    //Generar número secreto | random
    generateRandomNumber(){
        return Math.floor(Math.random() * 100) + 1;
    }

    //Procesar intentos
    processAttemps(){
        if(!this.gameActive) return;
        //Tomar parte entera del número
        const numberInput = parseInt(this.numberInput.value);
        
        //Validación de entradas
        if(!numberInput || numberInput < 1 || numberInput > 100){
            this.showFeedBack('Por favor ingresa un número válido entre 1 y 100', 'error');
            return;
        }

        this.attempts++;
        this.numberAttempted.push(numberInput);

        this.verifyNumber(numberInput);
        this.updateDisplay();
        this.updateAttempsHistory();

        //Limpiar entrada de números para el nuevo intento
        this.numberInput.value = '';
    }

    //Verificar número ingresado
    verifyNumber(number){
        //Case 1: Acierto y finalizacion
        if(number == this.secretNumber){
            this.showFeedBack(`¡Felicidades! Adivinaste el número ${this.secretNumber} en ${this.attempts} intentos`, 'success');
            this.finishGame(true);
        } 
        //Case 2: Intentos agotados
        else if (this.attempts >= this.maxAttempts){
            this.showFeedBack(`¡Se agotaron los intentos! El número secreto era ${this.secretNumber}`, 'game-over');
            this.finishGame(false);
        } 
        //Case 3: El juego aún no termina y pistas
        else{
            const clue = number > this.secretNumber ? 'menor' : 'mayor';
            const remainingAttempts = this.maxAttempts - this.attempts;
            this.showFeedBack(`El número es ${clue} que ${number}. Te quedan ${remainingAttempts} intentos.`, 'info')
        }
    }

    //Mostrar mensajes | Modal
    showFeedBack(message, type){
        this.feedback.textContent = message;
        this.feedback.className = `feedback ${type}`;
    }

    //Finalizar juego? | Victoria o derrota
    finishGame(victory){
        this.gameActive = false;
        this.numberInput.disabled = true;
        this.submitBtn.disabled = true;
        this.gameOverSection.classList.remove('hidden');

        if(!victory){
            this.gameOverInfo.classList.remove('hidden');
            this.correctNumberDisplay.textContent = this.secretNumber;
        }
    }

    //Para generar lista de intentos (Historial de números)
    updateAttempsHistory(){
        if(this.numberAttempted.length > 0){
            this.attemptsHistory.classList.remove('hidden');
            this.attemptsList.innerHTML = '';

            this.numberAttempted.forEach(number =>{
                const attemptItem = document.createElement('div');
                attemptItem.className = 'attempt-item';
                attemptItem.textContent = number;
                this.attemptsList.appendChild(attemptItem);
            });
        }
    }

    //Reiniciar juego
    restartGame(){
        // Reinicio de variables
        this.secretNumber = this.generateRandomNumber();
        this.attempts = 0;
        this.numberAttempted = [];
        this.gameActive = true;

        //Reinicio de interfaz
        this.numberInput.disabled = false;
        this.numberInput.value = '';
        this.submitBtn.disabled = false;
        this.attemptsHistory.classList.add('hidden');
        this.gameOverSection.classList.add('hidden');
        this.gameOverInfo.classList.add('hidden');
        this.attemptsList.innerHTML= '';

        this.showFeedBack('¡Nuevo juego iniciado! Ingresa un número para comenzar', 'info');
        this.updateDisplay();

        this.numberInput.focus;

    }
}

document.addEventListener('DOMContentLoaded', () =>{
    new MagicNumbers();
})