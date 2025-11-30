document.addEventListener("DOMContentLoaded", () => {
  const days = document.getElementById("days");
  const hours = document.getElementById("hours");
  const minutes = document.getElementById("minutes");
  const seconds = document.getElementById("seconds");

  const countdown = document.getElementById("countdown");
  const yearEl = document.getElementById("year");
  const loading = document.getElementById("loading");

  const nextYear = new Date().getFullYear() + 1;
  const newYearTime = new Date(`January 01 ${nextYear} 00:00:00`);

  function pad(unit) {
    return unit < 10 ? "0" + unit : unit;
  }

  function updateCountdown() {
    const now = new Date();
    const diff = newYearTime - now;

    const currentDays = Math.floor(diff / 1000 / 60 / 60 / 24);
    const currentHours = Math.floor(diff / 1000 / 60 / 60) % 24;
    const currentMinutes = Math.floor(diff / 1000 / 60) % 60;
    const currentSeconds = Math.floor(diff / 1000) % 60;

    // days kept as plain number (matches original behaviour)
    days.innerText = currentDays;
    hours.innerText = pad(currentHours);
    minutes.innerText = pad(currentMinutes);
    seconds.innerText = pad(currentSeconds);
  }

  // show the new year year text
  yearEl.innerText = nextYear;

  // show loading for 1s just like original, then reveal countdown
  setTimeout(() => {
    if (loading && loading.parentNode) loading.remove();
    countdown.style.display = "flex";
  }, 1000);

  // render immediately and then every second
  updateCountdown();
  setInterval(updateCountdown, 1000);
});
