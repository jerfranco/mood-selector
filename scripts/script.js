const mood = document.querySelector('select');

const body = document.querySelector('body');

mood.addEventListener('change', function() {
  const moodChoice = mood.value;
  if (moodChoice == "sad") {
    body.style.backgroundColor = '#90D5FF';
  } else if (moodChoice == "happy") {
    body.style.backgroundColor = 'yellow';
  } else if (moodChoice == "neutral") {
    body.style.backgroundColor = 'beige';
  } else {
    body.style.backgroundColor = '#FF4B33';
  }
})


