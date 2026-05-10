 AOS.init();



//  scroll paar fil mood 

// JavaScript فقط للـProgress Bar
const progressContainer = document.querySelector('.progress-container');
const progressBar = document.querySelector('.progress-bar');

function getMaxScroll() {
    return Math.max(
        document.documentElement.scrollHeight - document.documentElement.clientHeight,
        1
    );
}

window.addEventListener("scroll",()=>{
const scrollTop = window.scrollY;

  const docHeight = Math.max(
    document.body.scrollHeight,
    document.documentElement.scrollHeight
  );

  const winHeight = window.innerHeight;  // me showed smaal

  const maxScroll = docHeight - winHeight;

  const percentage = (scrollTop / maxScroll) * 100;

  progressBar.style.width = `${percentage}%`;
})
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}
progressContainer.addEventListener('click', scrollToTop);




//  scroll paar fil mood 




 // تحديد الهيدر
const header = document.getElementById("head");

// إضافة/إزالة الكلاس عند السكرول
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
   window.addEventListener("scroll", () => {
      if(window.scrollY > 700){
      header.style.height = "5px"
      header.style.opacity = "0"

    }else{
         header.style.height ="170px"
         header.style.opacity ="1"
    }
    });