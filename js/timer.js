// countdown timer from date https://www.w3schools.com/howto/howto_js_countdown.asp
// input timer countdown https://medium.com/@dimterion/making-html-css-js-timer-as-an-example-of-iterating-over-code-3d65f56737f4
// making the single digit numbers have a 0 https://stackoverflow.com/questions/26898378/javascript-countdown-timer-need-a-second-digit

let timerInterval;
var applause = new Audio('applause.mp3');

$('body').css({'background':'rgb(0,0,0)'});

function startTimer() {
  let timeRemaining = document.getElementById("minutesInput").value * 60;
  // let timeRemaining = document.getElementById("countdownDisplay").value * 60;

  updateDisplay(timeRemaining);

  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    timeRemaining--;

    updateDisplay(timeRemaining);

    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      document.getElementById('countdownDisplay').innerHTML = "Time is up!";
      applause.play();
      $('#countdownDisplay').css({'font-size':'20vw','line-height':'14vw','word-spacing':'-2.5vw'});
    }

  }, 1000);
}

function updateDisplay(time) {
  var minutes = Math.floor(time / 60);
  var seconds = time % 60;
  
  // if(minutes < 10){minutes = "0" + minutes;}
  if(seconds < 10){seconds = "0" + seconds;}

  if (time <= 120) {
    // $('body').addClass('red-animation')
    // $('body').css({'background': 'rgb(' + (255 - (time * 1.625) + 60) + ',0,0)'});
  }

  $('body').css({'background': 'rgb(' + (255 - (time * 2.125) + 60) + ',0,0)'});


  if (time <= 30) {
    $('#countdownDisplay').addClass('flash-animation')
  }

  document.getElementById("countdownDisplay").textContent = minutes + ':' + seconds;
}

$('button').on('click', function (){
  startTimer();
  $('body').removeClass('red-animation')
  $('#countdownDisplay').removeClass('flash-animation')
  $('#countdownDisplay').css({'font-size':'30vw','line-height':'20vw','word-spacing':'-4vw'});
  // applause.stop();
})