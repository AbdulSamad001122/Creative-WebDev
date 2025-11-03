// gsap.from("#page1 #box", {
//   scale: 0,
//   delay: 0.4,
//   duration: 1,
//   rotation: 360,
// });

// gsap.from("#page2 #box", {
//   scale: 0,
//   duration: 1,
//   rotation: 360,
//   scrollTrigger: {
//     trigger: "#page2 #box",
//     scroller: "body",
//     markers: true,
//     start: "top 60%",
//   },
// });

// gsap.from("#page3 #box", {
//   scale: 0,
//   delay: 1,
//   duration: 1,
//   rotation: 360,
// });

// gsap.from("#page2 h1", {
//   opacity: 0,
//   y: -30,
//   duration: 1,
//   scrollTrigger: {
//     trigger: "#page2 h1",
//     scroller: "body",
//     markers: true,
//     start: "top 60%",
//   },
// });

// gsap.from("#page2 h2", {
//   opacity: 0,
//   x: -30,
//   duration: 1,
//   scrollTrigger: {
//     trigger: "#page2 h1",
//     scroller: "body",
//     markers: true,
//     start: "top 50%",
//   },
// });

// gsap.from("#page2 #box", {
//   scale: 0,
//   opacity: 0,
//   duration: 1,
//   rotation: 360,
//   scrollTrigger: {
//     trigger: "#page2 #box",
//     scroller: "body",
//     markers: true,
//     start: "top 60%",
//     end: "top 30%",
//     scrub: 2,
//     pin: true,
//   },
// });

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

gsap.to("#page2 h1", {
  //   x: "-100vw",
  transform: "translateX(-100%)",
  scrollTrigger: {
    trigger: "#page2",
    scroller: "body",
    markers: true,
    start: "top top",
    end: "top -100%",
    scrub: 2,
    pin: true,
  },
});

