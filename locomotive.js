document.addEventListener("DOMContentLoaded", function () {
    const locoScroll = new LocomotiveScroll({
        el: document.querySelector("#boss"),
        smooth: true,
        lerp: 0.075 // Smooth scrolling without lag
    });
});