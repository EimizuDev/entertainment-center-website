var navBars = document.querySelector(".nav-bars");
var navLinks = document.querySelector("nav ul");
var eventDiv = document.querySelector(".event-side");
const img = document.getElementsByClassName("image");
const blur = document.getElementById("blur");
const focusedImage = document.getElementById("focused-image");
var eventButtonImg = document.querySelector(".google-events");
var notification = document.querySelector(".notification");

var eventExpanded = false;

function NavBarsToggle() {
  navBars.classList.toggle("active");
  navLinks.classList.toggle("active");

  if (navBars.classList.contains('active')) {
    if (eventDiv.classList.contains('active')) {
      eventDiv.classList.toggle("active");

      const button = document.querySelector(".event-button");

      button.setAttribute("aria-expanded", !eventExpanded);
      eventExpanded = !eventExpanded;

      eventButtonImg.src = "img/google-events-icon.gif";
    }
  }
}

function EventToggle() {
  eventDiv.classList.toggle("active");
  notification.style.visibility = "hidden";

  const button = document.querySelector(".event-button");

  button.setAttribute("aria-expanded", !eventExpanded);
  eventExpanded = !eventExpanded;

  if (eventDiv.classList.contains('active')) {
    eventButtonImg.src = "img/google-events-icon.png";

    if (navBars.classList.contains('active')) {
      navBars.classList.toggle("active");
      navLinks.classList.toggle("active");
    }
  } else {
    eventButtonImg.src = "img/google-events-icon.gif";
  }
}

function handleImageClick(event) {
  focusedImage.src = event.currentTarget.src;
  blur.style.display = "block";
  focusedImage.style.display = "block";
}

Array.from(img).forEach(image => {
    image.addEventListener("click", handleImageClick);
});

function unfocus() {
  blur.style.display = "none";
  focusedImage.style.display = "none";
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        unfocus();
    }
});

form = document.querySelector("form");
statusTxt = form.querySelector("span");

form.onsubmit = (e)=>{
  e.preventDefault();
  statusTxt.style.display = "block";
  statusTxt.innerText = "Jūsų žinutė siunčiama..."

  let xhr = new XMLHttpRequest();
  xhr.open("POST", "message.php", true);
  xhr.onload = ()=>{
    if(xhr.readyState == 4 && xhr.status == 200) {
      let response = xhr.response;
      form.reset();

      if (response === "Jūsų žinutė išsiųsta") {
        window.dataLayer = window.dataLayer || [];
        dataLayer.push({ event: 'formSubmitted' });
      }

      setTimeout(()=>{
        statusTxt.style.display = "none";
      }, 5000);
      statusTxt.innerText = response;
    }
  }
  let formData = new FormData(form);
  xhr.send(formData);
}

document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("video");

    video.disablePictureInPicture = true;

    if (window.location.hash === "#renginys") {
      const button = document.querySelector(".event-button");
      button.click();
    }

    heroImg = document.querySelector(".hero-img");
    heroImg.classList.toggle("active");
});

const modal = document.querySelector('.modal')
const modalBlur = document.querySelector('.modal-blur')
const btn = modal.querySelector('button')

btn.addEventListener('click', () => {
  modal.style.display = 'none';
  modalBlur.style.display = 'none';
});

promptCTA = document.querySelector(".CTA-scroll-prompt");

function checkScroll() {
  if (window.scrollY > (window.innerWidth < 1550 ? 100 : 250)) {
      hasScrolledPast = true;
      promptCTA.classList.toggle("active");
      window.removeEventListener("scroll", checkScroll);
  }
}

window.addEventListener("scroll", checkScroll);
