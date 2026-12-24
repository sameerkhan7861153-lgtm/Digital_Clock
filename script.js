const clock = document.getElementById('clock');
const date = document.getElementById('date');

function updateClock() {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString('en-us', {hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit'});
}

date.innerHTML = `<i class="fa-regular fa-calender"></i> ${now.toDateString()}`;

updateClock();
setInterval(updateClock, 1000);