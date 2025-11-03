var initalPath = `M 40 200 Q 775 200 1500 200`;

var finalPath = `M 40 200 Q 775 200 1500 200`;

var string = document.querySelector("#string");

string.addEventListener("mousemove", function (dets) {
  initalPath = `M 40 200 Q ${dets.x} ${dets.y} 1500 200`;
  gsap.to("svg path", {
    attr: { d: initalPath },
    duration: 0.3,
    ease: "powe3.out",
  });
  console.log(initalPath);
});

string.addEventListener("mouseleave", function () {
  gsap.to("svg path", {
    attr: { d: finalPath },
    duration: 1,
    ease: "elastic.out(1,0.1)",
  });
});
