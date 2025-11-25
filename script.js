let slideIndex = 0;
showSlides();

function showSlides() {
    let slides = document.getElementsByClassName("slide");

    // hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // increase index
    slideIndex++;

    // reset if past last slide
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // show current slide
    slides[slideIndex - 1].style.display = "block";

    // change slide every 3 seconds
    setTimeout(showSlides, 3000);
}
