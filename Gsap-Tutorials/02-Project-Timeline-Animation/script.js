let menuIcon = document.querySelector("#nav i");
var crossIcon = document.querySelector("#full i");

let tl = gsap.timeline();

tl.to("#full", {
  right: 0,
  duration: 0.2,
});

tl.from("#full h4", {
  x: 150,
  duration: 0.25,
  stagger: 0.1,
  opacity: 0,
});

tl.from("#full i", {
  opacity: 0,
  duration: 0.1,
});

tl.pause();

menuIcon.addEventListener("click", function () {
  tl.play();
});

crossIcon.addEventListener("click", function () {
  tl.reverse();
});
