const time = document.querySelector(".time");
const timeformate = document.querySelector(".timeformate");

document.addEventListener("DOMContentLoaded", () => {
  setInterval(showTime, 1000);
});

const showTime = () => {
  let data = new Date();

  let hr = data.getHours();
  let mins = data.getMinutes();
  let secs = data.getSeconds();

   hr = hr % 12 || 12;

  hr = hr < 10 ? `0${hr}` : hr;
  mins = mins < 10 ? `0${mins}` : mins;
  secs = secs < 10 ? `0${secs}` : secs;

  time.innerHTML = `${hr} : ${mins} : ${secs}`;

  timeformate.innerHTML = hr > 12 ? "AM" : "PM";
 };
