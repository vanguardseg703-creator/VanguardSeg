const menuIcon = document.getElementById("menu-icon");
const navLinks = document.getElementById("ulnav");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

const slides = document.querySelector('.proteger');
    const bars = document.querySelectorAll('.bar');
    let currentIndex = 0;
    const totalSlides = 3;
    const delay = 10000; // 5 segundos

    function updateSlide() {
      slides.style.transform = `translateX(-${currentIndex * 100}%)`;
      bars.forEach(bar => bar.classList.remove('active'));
      bars[currentIndex].classList.add('active');
    }

    function moveToSlide(index) {
      currentIndex = index;
      updateSlide();
    }

    function autoSlide() {
      currentIndex = (currentIndex + 1) % totalSlides;
      updateSlide();
    }

    setInterval(autoSlide, delay);
    updateSlide(); // inicializa a primeira vez
