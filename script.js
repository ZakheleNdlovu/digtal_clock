document.addEventListener('DOMContentLoaded', function () {
    // DOM Elements
    const timeElement = document.getElementById('time');
    const dateElement = document.getElementById('date');
    const modeButtons = document.querySelectorAll('.mode-btn');
    const startBtn = document.getElementById('start-btn');
    const stopBtn = document.getElementById('stop-btn');
    const resetBtn = document.getElementById('reset-btn');
    const lapBtn = document.getElementById('lap-btn');
    const setBtn = document.getElementById('set-btn');
    const timerInput = document.getElementById('timer-input');
    const lapsContainer = document.getElementById('laps-container');
    const hoursInput = document.getElementById('hours');
    const minutesInput = document.getElementById('minutes');
    const secondsInput = document.getElementById('seconds');

    // State variables
    let currentMode = 'clock';
    let stopwatchInterval = null;
    let timerInterval = null;
    let stopwatchTime = 0;
    let timerTime = 0;
    let laps = [];

    // Initialize the clock
    updateClock();
    setInterval(updateClock, 1000);

    // Mode switching
    modeButtons.forEach(button => {
        button.addEventListener('click', function () {
            const mode = this.getAttribute('data-mode');
            switchMode(mode);

            // Update active button
            modeButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Control buttons
    startBtn.addEventListener('click', start);
    stopBtn.addEventListener('click', stop);
    resetBtn.addEventListener('click', reset);
    lapBtn.addEventListener('click', recordLap);
    setBtn.addEventListener('click', setTimer);

    // Functions
    function updateClock() {
        const now = new Date();
        const time = now.toLocaleTimeString('en-US', { hour12: false });
        const date = now.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        timeElement.textContent = time;
        dateElement.textContent = date;
    }

    function switchMode(mode) {
        currentMode = mode;

        // Hide all controls first
        startBtn.classList.add('hidden');
        stopBtn.classList.add('hidden');
        resetBtn.classList.add('hidden');
        lapBtn.classList.add('hidden');
        setBtn.classList.add('hidden');
        timerInput.classList.add('hidden');
        lapsContainer.classList.add('hidden');

        // Show relevant controls based on mode
        if (mode === 'clock') {
            updateClock();
        } else if (mode === 'stopwatch') {
            resetStopwatch();
            startBtn.classList.remove('hidden');
            resetBtn.classList.remove('hidden');
            lapBtn.classList.remove('hidden');
            timeElement.textContent = formatTime(stopwatchTime);
        } else if (mode === 'timer') {
            resetTimer();
            timerInput.classList.remove('hidden');
            setBtn.classList.remove('hidden');
            resetBtn.classList.remove('hidden');
            timeElement.textContent = formatTime(timerTime);
        }
    }

    function start() {
        if (currentMode === 'stopwatch') {
            if (!stopwatchInterval) {
                stopwatchInterval = setInterval(function () {
                    stopwatchTime += 10;
                    timeElement.textContent = formatTime(stopwatchTime);
                }, 10);

                startBtn.classList.add('hidden');
                stopBtn.classList.remove('hidden');
            }
        } else if (currentMode === 'timer') {
            if (timerTime > 0 && !timerInterval) {
                timerInterval = setInterval(function () {
                    timerTime -= 10;

                    if (timerTime <= 0) {
                        timerTime = 0;
                        clearInterval(timerInterval);
                        timerInterval = null;
                        startBtn.classList.remove('hidden');
                        stopBtn.classList.add('hidden');
                        alert('Timer finished!');
                    }

                    timeElement.textContent = formatTime(timerTime);
                }, 10);

                startBtn.classList.add('hidden');
                stopBtn.classList.remove('hidden');
                timerInput.classList.add('hidden');
                setBtn.classList.add('hidden');
            }
        }
    }

    function stop() {
        if (currentMode === 'stopwatch' && stopwatchInterval) {
            clearInterval(stopwatchInterval);
            stopwatchInterval = null;
            startBtn.classList.remove('hidden');
            stopBtn.classList.add('hidden');
        } else if (currentMode === 'timer' && timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
            startBtn.classList.remove('hidden');
            stopBtn.classList.add('hidden');
        }
    }

    function reset() {
        if (currentMode === 'stopwatch') {
            resetStopwatch();
        } else if (currentMode === 'timer') {
            resetTimer();
        }
    }

    function resetStopwatch() {
        stop();
        stopwatchTime = 0;
        timeElement.textContent = formatTime(stopwatchTime);
        laps = [];
        lapsContainer.innerHTML = '';
        lapsContainer.classList.add('hidden');
    }

    function resetTimer() {
        stop();
        timerTime = 0;
        timeElement.textContent = formatTime(timerTime);
        timerInput.classList.remove('hidden');
        setBtn.classList.remove('hidden');
    }

    function recordLap() {
        if (currentMode === 'stopwatch' && stopwatchTime > 0) {
            laps.push(stopwatchTime);

            const lapItem = document.createElement('div');
            lapItem.className = 'lap-item';
            lapItem.innerHTML = `
                        <span>Lap ${laps.length}</span>
                        <span>${formatTime(stopwatchTime)}</span>
                    `;

            lapsContainer.appendChild(lapItem);
            lapsContainer.classList.remove('hidden');
        }
    }

    function setTimer() {
        const hours = parseInt(hoursInput.value) || 0;
        const minutes = parseInt(minutesInput.value) || 0;
        const seconds = parseInt(secondsInput.value) || 0;

        timerTime = (hours * 3600000) + (minutes * 60000) + (seconds * 1000);

        if (timerTime > 0) {
            timeElement.textContent = formatTime(timerTime);
            startBtn.classList.remove('hidden');
        } else {
            alert('Please set a valid time');
        }
    }

    function formatTime(milliseconds) {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        const ms = Math.floor((milliseconds % 1000) / 10);

        if (hours > 0) {
            return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(ms)}`;
        } else {
            return `${pad(minutes)}:${pad(seconds)}.${pad(ms)}`;
        }
    }

    function pad(number) {
        return number.toString().padStart(2, '0');
    }
});