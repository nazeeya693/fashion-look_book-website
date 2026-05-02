let slideIndex = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

function nextSlide() {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
}

function prevSlide() {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide(slideIndex);
}

function login() {
    localStorage.setItem("isLoggedIn", "true"); // save login
    document.getElementById("loginOverlay").style.display = "none";
}

window.onload = function () {
    let isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {
        document.getElementById("loginOverlay").style.display = "none";
    }
}; 

function logout() {
    localStorage.removeItem("isLoggedIn");
    location.reload();
} 

showSlide(slideIndex);