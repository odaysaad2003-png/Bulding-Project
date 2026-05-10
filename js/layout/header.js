const headerTopDown = document.querySelector("header");
console.log(headerTopDown);

let lastScroll = 0;

window.addEventListener("scroll", () => {

  let currentScroll = window.scrollY;

  // يبدأ بعد 900px
  if (currentScroll > 900) {

    // لو نازل لتحت
    if (currentScroll > lastScroll) {

      headerTopDown.classList.add("hidden");

    }

    // لو طالع لفوق
    else {

      headerTopDown.classList.remove("hidden");

    }

  } else {

    // بالبداية يضل ظاهر
    headerTopDown.classList.remove("hidden");

  }

  lastScroll = currentScroll;

});


let burgger = document.querySelector(".menu-toggle");

burgger.addEventListener("click", () => {
  document.querySelector(".menu-toggle").classList.toggle("active");
  document.querySelector(".nav-menu").classList.toggle("active-menu");
  // document.querySelector(".mobile-social").classList.toggle(".active-social");

})