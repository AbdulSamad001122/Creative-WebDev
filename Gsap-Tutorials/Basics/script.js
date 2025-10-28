// gsap.from("#box1", {
//   x: 1200,
//   duration: 2,
//   delay: 1,
//   rotate: 360,
//   backgroundColor: "blue",
//   borderRadius: "50%",
//   scale: 1.5,
// });

// gsap.from("#box2", {
//   x: 1200,
//   duration: 2,
//   delay: 1,
// });

// gsap.from("h1", {
//   y: 20,
//   opacity: 0,
//   duration: 1,
//   delay: 1,
//   stagger: 0.3,
// });

// gsap.to("#box1", {
//   x: 1200,
//   duration: 1,
//   delay: 0.5,
//   rotate: 360,
//   repeat: -1,
//   yoyo: true,
// });

// gsap.to("#box1", {
//   x: 1200,
//   duration: 1,
//   delay: 0.5,
//   rotate: 360,
// });

// gsap.to("#box2", {
//   x: 1200,
//   duration: 1,
//   delay: 0.5,
//   rotate: 360,
//   scale: 1.5,
// });

// gsap.to("#box3", {
//   x: 1200,
//   duration: 1,
//   delay: 0.5,
//   rotate: 360,
//   borderRadius: "50%",
// });

// let tl = gsap.timeline();

// tl.to("#box1", {
//   x: 1200,
//   duration: 1,
//   delay: 0.5,
//   rotate: 360,
// });

// tl.to("#box2", {
//   x: 1200,
//   duration: 1,
//   delay: 0,
//   rotate: 360,
//   scale: 1.5,
// });

// tl.to("#box3", {
//   x: 1200,
//   duration: 1,
//   delay: 0,
//   rotate: 360,
//   borderRadius: "50%",
// });

let tl = gsap.timeline();

tl.from("h2", {
  y: -20,
  opacity: 0,
  duration: 0.3,
  delay: 0.3,
});

tl.from("li", {
  y: -20,
  opacity: 0,
  duration: 0.3,
  stagger: 0.2,
});

tl.from("h1", {
  y: -20,
  opacity: 0,
  duration: 0.3,
  delay: 0.2,
});
