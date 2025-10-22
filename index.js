const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

const slidesContainer = document.querySelector(".slides");
const slides = document.querySelectorAll(".project");
const frame = document.getElementById("projectsFrame");

let current = 0;

const dots = document.querySelectorAll(".dot");
const dot = document.querySelector(".dot");
const dot1 = document.getElementById("dot1");
const dot2 = document.getElementById("dot2");
const dot3 = document.getElementById("dot3");
const dot4 = document.getElementById("dot4");
const dot5 = document.getElementById("dot5");
const dot6 = document.getElementById("dot6");

function showSlide(index) {
    index = (index + slides.length) % slides.length;
    current = index;
  
    // measure geometry
    const frameRect = frame.getBoundingClientRect();
  
    // position of the chosen slide relative to slidesContainer
    const slide = slides[index];
    // slide.offsetLeft gives distance from slidesContainer's content box left to the slide's left
    const slideCenter = slide.offsetLeft + slide.getBoundingClientRect().width / 2;
  
    // target center within frame (frame center relative to slidesContainer coordinates)
    // we want slideCenter + translateX = frameCenterInContainer
    const frameCenter = frameRect.width / 2;
  
    // compute translateX so that slideCenter lands at frameCenter
    const translateX = frameCenter - slideCenter;
  
    slidesContainer.style.transform = `translateX(${translateX}px)`;
  
    // visual depth effect
    slides.forEach((s, i) => {
      const diff = Math.abs(i - index);
      if (diff === 0) {
        s.style.transform = "scale(1)";
        s.style.opacity = "1";
        s.style.zIndex = "2";
      } else if (diff === 1) {
        s.style.transform = "scale(0.92)";
        s.style.opacity = "0.7";
        s.style.zIndex = "1";
      } else {
        s.style.transform = "scale(0.85)";
        s.style.opacity = "0.45";
        s.style.zIndex = "0";
      }
    });
  
    // update dots
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
}


prevBtn.addEventListener("click", () => {
    showSlide(current - 1);
})

nextBtn.addEventListener("click", () => {
    showSlide(current + 1);
})

dots.forEach((d, i) => {
    d.addEventListener("click", () => {
        showSlide(i);
    });
})

let auto = setInterval(() => showSlide(current + 1), 5000);


// setInterval(() => {
//     current = (current + 1) % slides.length;
//     showSlide(current);
// }, 4000)


showSlide(current);