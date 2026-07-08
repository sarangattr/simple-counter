const display = document.getElementById('counter-num');
const decreBtn = document.getElementById('decrement-btn');
const resetBtn = document.getElementById('reset-btn');
const increBtn = document.getElementById('increment-btn');

display.innerText = 0;

function increment() {
    display.innerText = Number(display.innerText) + 1;
    // display.innerText = String(num).padStart(4,'0');
}

function decrement() {
    if(display.innerText == 0) return;
    display.innerText = Number(display.innerText) - 1;
}

resetBtn.addEventListener('click',() => {
    display.innerText = '0';
});

decreBtn.addEventListener('click',function(){
    decrement();
});

increBtn.addEventListener('click',function(){
    increment();
});