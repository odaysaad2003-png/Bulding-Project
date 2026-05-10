
 new Swiper('.heroSwiper', {
    loop: true,
    autoplay: { delay: 5000, disableOnInteraction: false },
    speed: 800,
    effect: 'fade',
    fadeEffect: { crossFade: true },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  });


  // /fillter the project /


  const btnfilter = document.querySelectorAll(".filter-project li")

 console.log(btnfilter)

 
 







  // /fillter the project /
  // filter buttons
const filterBtns = document.querySelectorAll(".filter-project li");

// all projects
const projects = document.querySelectorAll(".box");



// loop on buttons
filterBtns.forEach((btn) => {

  btn.addEventListener("click", () => {

    // remove active class
    filterBtns.forEach((item) => {
      item.classList.remove("active-f");
    });

    // add active class
    btn.classList.add("active-f");

    // get filter value
    const filterValue = btn.dataset.filter;



    // loop on projects
    projects.forEach((project) => {

      // show all
      if (filterValue === "all") {

        project.classList.remove("hide");

      }

      // show matching projects
      else if (
        project.dataset.category.includes(filterValue)
      ) {

        project.classList.remove("hide");

      }

      // hide others
      else {

        project.classList.add("hide");

      }

    });

  });

});
  // /fillter the project /



  // testimonail slider
  $(document).ready(function(){

  $(".testimonials-carousel").owlCarousel({

    loop: true,

    margin: 30,

    nav: false,

    dots: true,
  autoplay: true,

  autoplayTimeout: 2000,

  smartSpeed: 7000,

  autoplayHoverPause: false,

  slideTransition: 'linear',

    responsive: {

      0: {
        items: 1
      },

      768: {
        items: 2
      },

      1200: {
        items: 3
      }

    }

  });

});
  // testimonail slider