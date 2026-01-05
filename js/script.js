
const second = document.querySelector('.s'),
      minute = document.querySelector('.m'),
      hour = document.querySelector('.h'),
      numHour = document.querySelector('.hours'),
      numMinute = document.querySelector('.minutes');

function clock() {
    const time = new Date();

    const h = time.getHours();
    const m = time.getMinutes();
    const s = time.getSeconds();

    hour.style.transform = `rotate(${h * 30 + m * 0.5}deg)`;
    minute.style.transform = `rotate(${m * 6 + s * 0.1}deg)`;
    second.style.transform = `rotate(${s * 6}deg)`;

    numHour.textContent = h < 10 ? "0" + h : h;
    numMinute.textContent = m < 10 ? "0" + m : m;

    setTimeout(clock, 1000);
}
clock();

const tabsItem = document.querySelectorAll(".tabsItem"),
      content = document.querySelectorAll(".tabsContentItem");

tabsItem.forEach((tab, i) => {
    tab.addEventListener("click", () => {
        tabsItem.forEach(t => t.classList.remove("active"));
        content.forEach(c => c.classList.remove("active"));

        tab.classList.add("active");
        content[i].classList.add("active");
    });
});


const swHour = document.querySelector('.stopwatch__hours'),
      swMinute = document.querySelector('.stopwatch__minutes'),
      swSecond = document.querySelector('.stopwatch__seconds'),
      swBtn = document.querySelector('.stopwatch__btn'),
      swDot = document.querySelector('.tabsLink__span');

let h = 0, m = 0, s = 0;
let timer = null;
let running = false;

function stopwatch() {
    s++;
    if (s === 60) {
        s = 0;
        m++;
    }
    if (m === 60) {
        m = 0;
        h++;
    }

    swHour.textContent = h;
    swMinute.textContent = m;
    swSecond.textContent = s;

    timer = setTimeout(stopwatch, 1000);
}

swBtn.addEventListener("click", () => {
    if (!running) {    
        stopwatch();
        running = true;
        swBtn.textContent = "stop";
        swDot.classList.add("active");
        swDot.classList.remove("active_clear");
    } else {
       
        clearTimeout(timer);
        running = false;
        swBtn.textContent = "start";

        h = 0;
        m = 0;
        s = 0;

        swHour.textContent = 0;
        swMinute.textContent = 0;
        swSecond.textContent = 0;

        swDot.classList.remove("active");
        swDot.classList.remove("active_clear");
    }
});



ь


