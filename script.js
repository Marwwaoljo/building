(() => {
    "use strict";

    /* =========================================================
       GSAP
    ========================================================= */

    if (
        typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined"
    ) {
        console.warn("GSAP / ScrollTrigger not loaded.");
        return;
    }

    gsap.registerPlugin(ScrollTrigger);


    /* =========================================================
       LENIS
    ========================================================= */

    if (window.Lenis) {

        const lenis = new Lenis({
            duration: 1.15,
            smoothWheel: true
        });

        lenis.on("scroll", ScrollTrigger.update);

        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);
    }


    /* =========================================================
       INTRO ANIMATIONS
    ========================================================= */

    gsap.from(".hero-copy > *", {
        y: 45,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out"
    });


    gsap.to(".tower", {
        y: 70,
        rotateZ: -4,

        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 1.4
        }
    });


    gsap.to(".hero-art", {
        x: 100,
        opacity: 0,

        scrollTrigger: {
            trigger: ".hero",
            start: "30% top",
            end: "bottom top",
            scrub: 1
        }
    });


    gsap.from(".huge", {
        y: 80,
        opacity: 0,

        scrollTrigger: {
            trigger: ".intro",
            start: "top 70%",
            end: "top 25%",
            scrub: 1
        }
    });


    gsap.from(".intro-copy", {
        y: 60,
        opacity: 0,

        scrollTrigger: {
            trigger: ".intro",
            start: "top 65%",
            end: "top 25%",
            scrub: 1
        }
    });


    gsap.utils.toArray(".service").forEach((card, i) => {

        gsap.from(card, {
            y: 80,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.08,

            scrollTrigger: {
                trigger: card,
                start: "top 85%"
            }
        });

    });


    gsap.from(".statement h2", {
        y: 100,
        opacity: 0,

        scrollTrigger: {
            trigger: ".statement",
            start: "top 75%",
            end: "top 25%",
            scrub: 1
        }
    });


    /* =========================================================
       CANVAS TUNNEL
    ========================================================= */

    const canvas = document.getElementById("tunnel");

    if (canvas) {

        const ctx = canvas.getContext("2d");

        const progressElement =
            document.getElementById("progress");

        let W = 0;
        let H = 0;

        const dpr =
            Math.min(
                window.devicePixelRatio || 1,
                2
            );

        let scrollProgress = 0;

const tunnelImage = new Image();

tunnelImage.src = "./images/pic01.png";
        function resizeTunnel() {

            W = canvas.clientWidth;
            H = canvas.clientHeight;

            canvas.width = W * dpr;
            canvas.height = H * dpr;

            ctx.setTransform(
                dpr,
                0,
                0,
                dpr,
                0,
                0
            );
        }


        window.addEventListener(
            "resize",
            resizeTunnel
        );

        resizeTunnel();


        const rings =
            Array.from(
                { length: 22 },
                (_, i) => ({
                    z: i / 22,
                    rot:
                        (i % 2 ? -1 : 1) *
                        i *
                        0.015
                })
            );


        function drawTunnel(t) {

            ctx.clearRect(
                0,
                0,
                W,
                H
            );

            const cx = W / 2;
            const cy = H / 2;

            const max =
                Math.max(W, H) * 1.1;


            rings.forEach((r, i) => {

    const speed =
        (
            t * 0.000035 +
            scrollProgress * 0.7
        ) % 1;

    const z =
        (r.z + speed) % 1;

    const scale =
        1 - z;

    const w =
        max * scale;

    const h =
        w * 0.66;

    const angle =
        r.rot +
        Math.sin(
            t * 0.00025 + i
        ) * 0.025;


    ctx.save();

    ctx.translate(
        cx,
        cy
    );

    ctx.rotate(angle);


    /* =====================================================
       TUNNEL FRAME
    ===================================================== */

    ctx.strokeStyle =
        `rgba(
            190,
            135,
            91,
            ${0.05 + (1 - z) * 0.26}
        )`;

    ctx.lineWidth =
        z < 0.2
            ? 1.5
            : 1;


    ctx.strokeRect(
        -w / 2,
        -h / 2,
        w,
        h
    );


    ctx.restore();

});
/* =========================================================
   CENTER IMAGE
========================================================= */

if (
    tunnelImage.complete &&
    tunnelImage.naturalWidth > 0
) {

    const imageW = Math.min(
        W * 1,
        1000
    );

    const imageH =
        imageW * 1;


    ctx.save();

    ctx.translate(
        cx,
        cy
    );


    /* الصورة */

    ctx.globalAlpha = 0.92;

    ctx.drawImage(
        tunnelImage,
        -imageW / 2,
        -imageH / 2,
        imageW,
        imageH
    );


   


    ctx.restore();
}
            /* CENTER FRAME */

            const pulse =
                1 +
                Math.sin(t * 0.002) *
                0.035;


            ctx.save();

            ctx.translate(
                cx,
                cy
            );

            ctx.scale(
                pulse,
                pulse
            );

            ctx.strokeStyle =
                "rgba(208,151,98,.72)";

            ctx.strokeRect(
                -45,
                -62,
                90,
                124
            );

            ctx.fillStyle =
                "rgba(208,151,98,.025)";

            ctx.fillRect(
                -45,
                -62,
                90,
                124
            );

            ctx.restore();


            requestAnimationFrame(
                drawTunnel
            );
        }


        requestAnimationFrame(
            drawTunnel
        );


        ScrollTrigger.create({

            trigger: ".tunnel-section",

            start: "top bottom",

            end: "bottom top",

            onUpdate: (self) => {

                scrollProgress =
                    self.progress;

                if (progressElement) {

                    progressElement.textContent =
                        Math.round(
                            60 +
                            self.progress *
                            39
                        ) +
                        "%";
                }
            }

        });

    }


    /* =========================================================
       MAGNETIC BUTTONS
    ========================================================= */

    document
        .querySelectorAll(
            ".outline-btn,.menu"
        )
        .forEach((el) => {

            el.addEventListener(
                "mousemove",
                (e) => {

                    const r =
                        el.getBoundingClientRect();

                    const x =
                        (
                            e.clientX -
                            (
                                r.left +
                                r.width / 2
                            )
                        ) *
                        0.12;

                    const y =
                        (
                            e.clientY -
                            (
                                r.top +
                                r.height / 2
                            )
                        ) *
                        0.12;


                    gsap.to(el, {
                        x,
                        y,
                        duration: 0.25
                    });

                }
            );


            el.addEventListener(
                "mouseleave",
                () => {

                    gsap.to(el, {
                        x: 0,
                        y: 0,
                        duration: 0.35
                    });

                }
            );

        });


    /* =========================================================
       DESKTOP CURSOR
    ========================================================= */

    const cursor =
        document.querySelector(".cursor");


    if (
        cursor &&
        window.matchMedia(
            "(pointer:fine)"
        ).matches
    ) {

        window.addEventListener(
            "mousemove",
            (e) => {

                cursor.style.opacity = "1";

                gsap.to(cursor, {

                    left: e.clientX,
                    top: e.clientY,

                    duration: 0.15

                });

            }
        );


        document
            .querySelectorAll(
                "a,button,.service"
            )
            .forEach((el) => {

                el.addEventListener(
                    "mouseenter",
                    () => {

                        gsap.to(cursor, {

                            width: 12,
                            height: 12,

                            duration: 0.2

                        });

                    }
                );


                el.addEventListener(
                    "mouseleave",
                    () => {

                        gsap.to(cursor, {

                            width: 12,
                            height: 12,

                            duration: 0.2

                        });

                    }
                );

            });

    }
document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".mirror-text").forEach((element) => { 
        const text = element.textContent;
         element.innerHTML = [...text] .map(char => {
             // المحافظة على المسافة 
             if (char === " ") {
                 return
                  `<span class="mirror-space">&nbsp;</span>`; }
                   return `<span class="mirror-char">${char}</span>`; 
                }) .join(""); });
  
    const hero = document.querySelector(".hero");
    const image = document.querySelector(".hero-image img");

    if (!hero || !image) return;

    let currentY = 0;
    let targetY = 0;

    function updateHeroImage() {

        const rect = hero.getBoundingClientRect();
        const viewport = window.innerHeight;

        // نسبة تقدم السكرول داخل الـ Hero
        const progress = Math.min(
            Math.max(
                -rect.top / viewport,
                0
            ),
            1
        );

        // حركة الصورة
        targetY = progress * -70;

    }

    function animate() {

        currentY +=
            (targetY - currentY) * 0.08;

        image.style.transform =
            `translate3d(0, ${currentY}px, 0)`;

        requestAnimationFrame(animate);
    }

    window.addEventListener(
        "scroll",
        updateHeroImage,
        { passive: true }
    );

    updateHeroImage();
    animate();
                /* =========================================================
       CONTENT
       كل صورة معها عنوان ووصف
    ========================================================= */
    const content = [

                {image: "../images/house-01.jpeg",
                    title: "FOUNDATION",

                    description:
                        "Every enduring structure begins with a strong foundation."
                },

                {image: "../images/house-02.jpeg",
                    title: "STRUCTURE",

                    description:
                        "Strong foundations evolve into structure, direction and scale."
                },

                {image: "../images/house-03.jpeg",
                    title: "FORM",

                    description:
                        "Ideas take shape through clarity, discipline and continuous movement."
                },

                {image: "../images/house-04.jpeg",
                    title: "DETAIL",

                    description:
                        "The smallest decisions define the character of the whole."
                },

                {image: "./images/house-05.jpeg",
                    title: "COMPLETE",

                    description:
                        "A complete vision built to endure, evolve and keep moving."
                }

            ];

    /* =========================================================
       ELEMENTS
    ========================================================= */

    const sequence = document.querySelector("#coffee");
    const inner = document.querySelector(".house-images");
    const overlay = document.querySelector(".house-overlay");
    const counter = document.querySelector("#current-stage");
    const total = document.querySelector("#last-stage");
const stageLines = document.querySelectorAll(".stage-line");
    if (!sequence || !inner) return;


    /* =========================================================
       CREATE IMAGE CONTAINER
    ========================================================= */

    const imageContainer = document.createElement("div");
    imageContainer.className = "coffee-images";

    inner.insertBefore(imageContainer, overlay);


    /* =========================================================
       CREATE TEXT CONTAINER
    ========================================================= */

    const textContainer = document.createElement("div");
    textContainer.className = "coffee-content";

    inner.appendChild(textContainer);


    /* =========================================================
       CREATE IMAGES + TEXT FROM ARRAY
    ========================================================= */

    content.forEach(function (item, index) {

        /* IMAGE */

        const frame = document.createElement("div");
        frame.className = "house-image";

        if (index === 0) {
            frame.classList.add("active");
        }

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.title;

        frame.appendChild(image);
        imageContainer.appendChild(frame);


        /* TEXT */

        const text = document.createElement("div");
        text.className = "coffee-text-stage";

        if (index === 0) {
            text.classList.add("active");
        }

        text.innerHTML = `
            <span>ROQAN · COFFEE</span>

            <h2>
                ${item.title}<br>
                
            </h2>

            <p>
                ${item.description}
            </p>
        `;

        textContainer.appendChild(text);
    });


    /* =========================================================
       GET CREATED ELEMENTS
    ========================================================= */

    const frames = imageContainer.querySelectorAll(".house-image");
    const texts = textContainer.querySelectorAll(".coffee-text-stage");


    /* =========================================================
       COUNTER
    ========================================================= */

    if (total) {
        total.textContent = String(content.length).padStart(2, "0");
    }


    /* =========================================================
       CURRENT STAGE
    ========================================================= */

    let currentIndex = 0;


    /* =========================================================
       CHANGE STAGE
       الصورة + العنوان + الوصف يتغيرون مع بعض
       لا Scale
       لا حركة للصورة
       فقط Fade بسيط
    ========================================================= */

    function changeStage(index) {

        if (index === currentIndex) return;

        currentIndex = index;

        frames.forEach(function (frame, i) {
            frame.classList.toggle("active", i === index);
        });

        texts.forEach(function (text, i) {
            text.classList.toggle("active", i === index);
        });
   stageLines.forEach(function (stage, i) {

        stage.classList.toggle(
            "active",
            i === index
        );

    });
        if (counter) {
            counter.textContent = String(index + 1).padStart(2, "0");
        }
    }


    /* =========================================================
       SCROLL
    ========================================================= */

    function updateSequence() {

        const rect = sequence.getBoundingClientRect();

        const scrollable =
            sequence.offsetHeight - window.innerHeight;

        if (scrollable <= 0) return;

        let progress = -rect.top / scrollable;

        progress = Math.max(
            0,
            Math.min(1, progress)
        );

        let index = Math.floor(
            progress * content.length
        );

        if (index >= content.length) {
            index = content.length - 1;
        }

        changeStage(index);
    }


    /* =========================================================
       SCROLL EVENT
    ========================================================= */

    let ticking = false;

    window.addEventListener(
        "scroll",
        function () {

            if (ticking) return;

            ticking = true;

            requestAnimationFrame(function () {

                updateSequence();

                ticking = false;
            });
        },
        {
            passive: true
        }
    );


    /* =========================================================
       RESIZE
    ========================================================= */

    window.addEventListener(
        "resize",
        updateSequence
    );


    /* =========================================================
       INITIAL
    ========================================================= */

    currentIndex = -1;
    changeStage(0);
    updateSequence();

});

})();