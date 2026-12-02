let stratBtn = document.getElementById('start')
let stopBtn = document.getElementById('stop')
let resetBtn = document.getElementById('reset')
let resumetBtn = document.getElementById('resume')
let secounds = document.getElementById('secounds')
let minutes = document.getElementById('minutes')
let hours = document.getElementById('hours')
let timerInterval


stratBtn.addEventListener('click' , function(){
    stopBtn.style.display = "block"
    stratBtn.style.display = "none"
    
    if (timerInterval) return

    timerInterval = setInterval(() => {
        secounds.textContent = String(Number(secounds.textContent) + 1).padStart(2, 0)
        if (secounds.textContent === "60") {
            minutes.textContent = String(Number(minutes.textContent) + 1).padStart(2 , 0)
            secounds.textContent = "00"
        }
        if (minutes.textContent === "60") {
            hours.textContent = String(Number(hours.textContent) + 1).padStart(2 , 0)
            secounds.textContent = "00"
            minutes.textContent = "00"
        }
    }, 1000);
})

resumetBtn.addEventListener('click' , function(){
    
    resetBtn.style.display = "none"
    stopBtn.style.display = "block"

    if (timerInterval) return

    timerInterval = setInterval(() => {
        secounds.textContent = String(Number(secounds.textContent) + 1).padStart(2, 0)
        if (secounds.textContent === "60") {
            minutes.textContent = String(Number(minutes.textContent) + 1).padStart(2 , 0)
            secounds.textContent = "00"
        }
        if (minutes.textContent === "60") {
            hours.textContent = String(Number(hours.textContent) + 1).padStart(2 , 0)
            secounds.textContent = "00"
            minutes.textContent = "00"
        }
    }, 1000);
})

stopBtn.addEventListener('click', function () {
    clearInterval(timerInterval)
    timerInterval = null
    resumetBtn.style.display = "block"
    stopBtn.style.display = "none"
    resetBtn.style.display = "block"
})

resetBtn.addEventListener('click', function () {
    clearInterval(timerInterval)
    secounds.textContent = "00"
    minutes.textContent = "00"
    hours.textContent = "00"
    timerInterval = null
    stopBtn.style.display = "none"
    resetBtn.style.display = "none"
    resumetBtn.style.display = "none"
    stratBtn.style.display = "block"
})