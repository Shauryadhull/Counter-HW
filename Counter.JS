window.onload = function () {
    var count = 0;
    var appendCount = document.getElementById("count");
    var buttonIncrement = document.getElementById("button-increment");
    var buttonDecrement = document.getElementById("button-decrement");
    var buttonReset = document.getElementById("button-reset");

    buttonIncrement.onclick = function() {
        count++;
        appendCount.innerHTML = count;
    }

    buttonDecrement.onclick = function() {
        count--;
        appendCount.innerHTML = count;
    }

    buttonReset.onclick = function() {
        count = 0;
        appendCount.innerHTML = count;
    }
}
    var buttonStop = document.getElementById("button-stop");
    var buttonReset = document.getElementById("button-reset");
    var Interval;

    buttonStart.onclick = function() {
        clearInterval(Interval);
        Interval = setInterval(startTimer, 10);
    }

    buttonStop.onclick = function() {
        clearInterval(Interval);
    }

    buttonReset.onclick = function() {
        clearInterval(Interval);
        milliseconds = "00";
        seconds = "00";
        appendMilliseconds.innerHTML = milliseconds;
        appendSeconds.innerHTML = seconds;
    }

function startTimer() {
    milliseconds++;

    if (milliseconds <= 9) {
        appendMilliseconds.innerHTML = "0" + milliseconds;
    }
    if (milliseconds > 9) {
        appendMilliseconds.innerHTML = milliseconds;
    }
    if (milliseconds > 99) {
        seconds++;
        appendSeconds.innerHTML = seconds;
        milliseconds = 0;
        appendMilliseconds.innerHTML = "00";
    }
    if (seconds > 9) {
        appendSeconds.innerHTML = seconds;
    }
}
