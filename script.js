let second = document.querySelector(".sec");
let minutes = document.querySelector(".min");
let hour = document.querySelector(".Hour");
let btns = document.querySelectorAll("button");
let clock;
let hr = 0;
let min = 0;
let sec = 0;

let turn = 0;

let st = (clock) => {
  clearInterval(clock);
};

let time = () => {
  clock = setInterval(() => {
    sec += 1;
    second.textContent = "0" + sec;
    if (sec >= 10) {
      second.textContent = sec;
      if (sec == 60) {
        sec = 1;
        min += 1;
        minutes.textContent = "0" + min;
        if (min >= 10) {
          minutes.textContent = min;
          if (min == 60) {
            min = 1;
            hr += 1;
            hour.textContent = "0" + hr;
            if (hr >= 10) {
              hour.textContent = hr;
              if (hr == 60) {
                hr = 0;
                min = 0;
                sec = 0;
              }
            }
          }
        }
      }
    }
  }, 1000);
};

let arr = Array.from(btns);

arr.forEach((e) => {
  e.addEventListener("click", () => {
    if (e.textContent == "Start / Stop") {
      if (turn == 1) {
        time();
        turn = 0;
      } else {
        st(clock);
        turn = 1;
      }
    } else if (e.textContent == "Reset") {
      sec = 0;
      min = 0;
      hr = 0;
      second.textContent = "0" + sec;
      minutes.textContent = "0" + min;
      hour.textContent = "0" + hr;
      st(clock);
    }
  });
});
