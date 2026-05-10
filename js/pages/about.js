// typing style effect
/* =========================
   TYPING EFFECT
========================= */

const typingText = document.querySelector(".typing-text");

/* نخزن النص الأصلي */

const originalText = typingText.textContent;

/* نفرغ العنصر */

typingText.textContent = "";

/* index للحروف */

let index = 0;

/* function */

function typeWriter() {

  /* إذا لسا في حروف */

  if (index < originalText.length) {

    /* أضف حرف */

    typingText.textContent += originalText.charAt(index);

    /* زيد العداد */

    index++;

    /* استدعي الفنكشن مرة ثانية */

    setTimeout(typeWriter, 40); // سرعة الكتابة (50ms بين كل حرف)

  }

}

/* start */

typeWriter();




// /* =========================
//    NUMBER COUNTER EFFECT
// ========================= */

// ===== COUNTER ANIMATION JS =====
const counters = [
  { id: 'c1', target: 12,    suffix: '+', duration: 1800 },
  { id: 'c2', target: 350,   suffix: 'k', duration: 2000 },
  { id: 'c3', target: 940,   suffix: '+', duration: 2200 },
  { id: 'c4', target: 12000, suffix: '+', duration: 2400 },
];

function animateCounter(el, target, suffix, duration) {
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    const value = Math.round(ease * target);
    const display = target >= 1000
      ? (value / 1000).toFixed(value < 1000 ? 1 : 0) + 'k'
      : value + suffix;
    el.innerHTML = display.includes('k')
      ? display.replace('k', '<span class="suffix">k</span>')
      : value + '<span class="suffix">' + suffix + '</span>';
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// يشتغل الكاونتر لما يظهر السيكشن على الشاشة
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      counters.forEach(c => {
        animateCounter(document.getElementById(c.id), c.target, c.suffix, c.duration);
      });
      observer.disconnect();
    }
  });
}, { threshold: 0.3 });

observer.observe(document.querySelector('.numbers-section'));




// /* =========================
//    NUMBER COUNTER EFFECT
// ========================= */

/* =========================
   PROGRESS ANIMATION
========================= */
/* =========================
   PROGRESS + COUNTER
========================= */

const progressBars =
document.querySelectorAll(".progress-bar span");

/* observer */

const progressObserver =
new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if (entry.isIntersecting) {

      /* progress bar */

      const progress =
      entry.target.dataset.progress;

      entry.target.style.width = progress;

      /* counter */

      const numberElement =
      entry.target
      .closest(".progress-item")
      .querySelector(".progress-number");

      const goal =
      +numberElement.dataset.goal;

      let count = 0;

      /* speed */

      const interval = setInterval(() => {

        count++;

        numberElement.textContent =
        count + "%";

        if (count >= goal) {

          clearInterval(interval);

        }

      }, 20);

      /* stop observe */

      progressObserver.unobserve(entry.target);

    }

  });

}, {

  threshold: 0.5

});

/* observe */

progressBars.forEach((bar) => {

  progressObserver.observe(bar);

});