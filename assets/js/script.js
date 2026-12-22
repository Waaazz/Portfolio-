$(document).ready(function () {

    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    $(window).on('scroll load', function () {
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        if (window.scrollY > 60) {
            document.querySelector('#scroll-top').classList.add('active');
        } else {
            document.querySelector('#scroll-top').classList.remove('active');
        }

        // scroll spy
        $('section').each(function () {
            let height = $(this).height();
            let offset = $(this).offset().top - 200;
            let top = $(window).scrollTop();
            let id = $(this).attr('id');

            if (top > offset && top < offset + height) {
                $('.navbar ul li a').removeClass('active');
                $('.navbar').find(`[href="#${id}"]`).addClass('active');
            }
        });
    });

    // smooth scrolling
    $('a[href*="#"]').on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $($(this).attr('href')).offset().top,
        }, 500, 'linear')
    });

    // <!-- emailjs to mail contact form data -->
    $("#contact-form").submit(function (event) {
        emailjs.init("JseNAPwgcJNnoFf67");

        emailjs.sendForm('service_wtoxho6', 'template_odcp4sl', '#contact-form')
            .then(function (response) {
                console.log('SUCCESS!', response.status, response.text);
                document.getElementById("contact-form").reset();
                alert("Message envoyé avec succès !");
            }, function (error) {
                console.log('FAILED...', error);
                alert("Échec de l'envoi. Réessayez !");
            });
        event.preventDefault();
    });

    // <!-- emailjs to mail contact form data -->

});

document.addEventListener('visibilitychange',
    function () {
        if (document.visibilityState === "visible") {
            document.title = "Portfolio | ABDOUL AZIZ WOUBI";
            $("#favicon").attr("href", "assets/images/favicon.png");
        }
        else {
            document.title = "Come Back To Portfolio";
            $("#favicon").attr("href", "assets/images/favhand.png");
        }
    });

    document.querySelectorAll('.voir-plus-btn').forEach(button => {
        button.addEventListener('click', () => {
            const details = button.nextElementSibling;
            if (details.style.display === "block") {
            details.style.display = "none";
            button.textContent = "Voir plus";
            } else {
            details.style.display = "block";
            button.textContent = "Voir moins";
            }
        });
        });


// <!-- typed js effect starts -->
var typed = new Typed(".typing-text", {
    strings: ["Machine Learning", "Développement Python", "Développement Web"],
    loop: true,
    typeSpeed: 50,
    backSpeed: 25,
    backDelay: 500,
});
// <!-- typed js effect ends -->

async function fetchData(type = "skills") {
    let response
    type === "skills" ?
        response = await fetch("skills.json")
        :
        response = await fetch("./projects/projects.json")
    const data = await response.json();
    return data;
}

function showSkills(skills) {
    let skillsContainer = document.getElementById("skillsContainer");
    let skillHTML = "";
    skills.forEach(skill => {
        skillHTML += `
        <div class="bar">
              <div class="info">
                <img src=${skill.icon} alt="skill" />
                <span>${skill.name}</span>
              </div>
            </div>`
    });
    skillsContainer.innerHTML = skillHTML;
}

function showProjects(projects) {
    let projectsContainer = document.querySelector("#work .box-container");
    let projectHTML = "";
    projects.slice(0, 6).forEach(project => {
        projectHTML += `
        <div class="box tilt">
      <img draggable="false" src="/assets/images/projects/${project.image}.png" alt="project" />
      <div class="content">
        <div class="tag">
        <h3>${project.name}</h3>
        </div>
        <div class="desc">
          <p>${project.desc}</p>
          <div class="btns">
            <a href="${project.links.view}" class="btn" target="_blank"><i class="fas fa-eye"></i> View</a>
            <a href="${project.links.code}" class="btn" target="_blank">Code <i class="fas fa-code"></i></a>
          </div>
        </div>
      </div>
    </div>`
    });
    projectsContainer.innerHTML = projectHTML;

    // <!-- tilt js effect starts -->
    VanillaTilt.init(document.querySelectorAll(".tilt"), {
        max: 15,
    });
    // <!-- tilt js effect ends -->

    /* ===== SCROLL REVEAL ANIMATION ===== */
    const srtop = ScrollReveal({
        origin: 'top',
        distance: '80px',
        duration: 1000,
        reset: true
    });

    /* SCROLL PROJECTS */
    srtop.reveal('.work .box', { interval: 200 });

}

// Les compétences et les projets sont écrits directement dans index.html
// (l'ancien chargement depuis skills.json / projects.json écrasait ce contenu).

// <!-- tilt js effect starts -->
VanillaTilt.init(document.querySelectorAll(".tilt"), {
    max: 15,
});
// <!-- tilt js effect ends -->


// pre loader start
// function loader() {
//     document.querySelector('.loader-container').classList.add('fade-out');
// }
// function fadeOut() {
//     setInterval(loader, 500);
// }
// window.onload = fadeOut;
// pre loader end

// disable developer mode
document.onkeydown = function (e) {
    if (e.keyCode == 123) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) {
        return false;
    }
}




/* ===== SCROLL REVEAL ANIMATION ===== */
const srtop = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 1000,
    reset: true
});

/* SCROLL HOME */
srtop.reveal('.home .content h3', { delay: 200 });
srtop.reveal('.home .content p', { delay: 200 });
srtop.reveal('.home .content .btn', { delay: 200 });

srtop.reveal('.home .image', { delay: 400 });
srtop.reveal('.home .linkedin', { interval: 600 });
srtop.reveal('.home .github', { interval: 800 });
srtop.reveal('.home .twitter', { interval: 1000 });
srtop.reveal('.home .telegram', { interval: 600 });
srtop.reveal('.home .instagram', { interval: 600 });
srtop.reveal('.home .dev', { interval: 600 });

/* SCROLL ABOUT */
srtop.reveal('.about .content h3', { delay: 200 });
srtop.reveal('.about .content .tag', { delay: 200 });
srtop.reveal('.about .content p', { delay: 200 });
srtop.reveal('.about .content .box-container', { delay: 200 });
srtop.reveal('.about .content .resumebtn', { delay: 200 });


/* SCROLL SKILLS */
srtop.reveal('.skills .container', { interval: 200 });
srtop.reveal('.skills .container .bar', { delay: 400 });

/* SCROLL EDUCATION */
srtop.reveal('.education .box', { interval: 200 });

/* SCROLL PROJECTS */
srtop.reveal('.work .box', { interval: 200 });

/* SCROLL EXPERIENCE */
srtop.reveal('.experience .timeline', { delay: 400 });
srtop.reveal('.experience .timeline .container', { interval: 400 });

/* SCROLL CONTACT */
srtop.reveal('.contact .container', { delay: 400 });
srtop.reveal('.contact .container .form-group', { delay: 400 });



// Loader
// (pas de préchargeur dans la page : l'ancien code levait une erreur toutes les 1,5 s)

// Menu toggle (mobile)
let menu = document.querySelector("#menu");
let navbar = document.querySelector(".navbar");

menu.onclick = () => {
  menu.classList.toggle("fa-times");
  navbar.classList.toggle("nav-toggle");
};

window.onscroll = () => {
  menu.classList.remove("fa-times");
  navbar.classList.remove("nav-toggle");
};



/* =====================================================================
   Compétences & Projets v2
   ===================================================================== */
(function () {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- apparition au scroll (une seule fois, avec léger décalage) ---
    let io = null;
    if (!reduce && "IntersectionObserver" in window) {
        document.documentElement.classList.add("js-reveal");
        io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                e.target.classList.add("is-in");
                io.unobserve(e.target);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    function observe(list) {
        if (!io) return;
        list.forEach((el, i) => {
            el.style.transitionDelay = (i % 3) * 0.1 + "s";
            io.observe(el);
        });
    }
    observe(document.querySelectorAll(".skill-panel"));

    // --- filtres + "voir tous les projets" ---
    const grid = document.getElementById("projectGrid");
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll(".pcard"));
    const buttons = document.querySelectorAll(".filter-btn");
    const moreWrap = document.querySelector(".project-more");
    const moreBtn = document.getElementById("projectMore");
    const LIMIT = 6;
    let filter = "all";
    let expanded = false;

    function render() {
        const matching = cards.filter((c) => filter === "all" || c.dataset.cat.split(" ").includes(filter));
        const limit = expanded ? Infinity : LIMIT;
        const shown = [];
        cards.forEach((c) => c.classList.add("is-hidden"));
        matching.forEach((c, i) => {
            if (i < limit) { c.classList.remove("is-hidden"); shown.push(c); }
        });
        // rejoue l'animation d'apparition sur les cartes visibles
        if (io) {
            shown.forEach((c) => c.classList.remove("is-in"));
            requestAnimationFrame(() => observe(shown));
        }
        moreWrap.classList.toggle("is-hidden", matching.length <= LIMIT);
        moreBtn.classList.toggle("is-open", expanded);
        moreBtn.firstChild.textContent = expanded ? "Voir moins " : "Voir tous les projets (" + matching.length + ") ";
    }

    buttons.forEach((b) => b.addEventListener("click", () => {
        buttons.forEach((x) => x.classList.toggle("active", x === b));
        filter = b.dataset.filter;
        expanded = false;
        render();
    }));

    moreBtn.addEventListener("click", () => {
        expanded = !expanded;
        render();
        if (!expanded) grid.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    render();
})();

/* =====================================================================
   Aperçus de projets : défilement des captures + fenêtre d'aperçu rapide
   ===================================================================== */
(function () {
    const cards = Array.from(document.querySelectorAll(".pcard.has-preview"));
    if (!cards.length) return;

    // --- capture longue : calcule la distance de défilement au survol ---
    function setShift(screen) {
        const img = screen.querySelector("img");
        const shift = Math.min(0, screen.clientHeight - img.offsetHeight);
        screen.style.setProperty("--shift", shift + "px");
    }
    document.querySelectorAll(".mock-laptop__screen.is-tall").forEach((screen) => {
        const img = screen.querySelector("img");
        if (img.complete) setShift(screen); else img.addEventListener("load", () => setShift(screen));
        screen.closest(".pcard").addEventListener("mouseenter", () => setShift(screen));
    });

    // --- fenêtre d'aperçu rapide ---
    const esc = (t) => String(t).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
    const qv = document.createElement("div");
    qv.className = "qv";
    qv.setAttribute("aria-hidden", "true");
    qv.innerHTML = `
      <div class="qv__backdrop" data-close></div>
      <div class="qv__dialog" role="dialog" aria-modal="true" aria-labelledby="qvTitle">
        <button type="button" class="qv__close" data-close aria-label="Fermer"><i class="fas fa-times"></i></button>
        <div class="qv__stage">
          <div class="qv__tabs" role="tablist">
            <button type="button" class="qv__tab active" data-tab="desktop"><i class="fas fa-desktop"></i> Ordinateur</button>
            <button type="button" class="qv__tab" data-tab="mobile"><i class="fas fa-mobile-alt"></i> Mobile</button>
          </div>
          <div class="qv__panel active" data-panel="desktop">
            <div class="frame-browser">
              <div class="frame-browser__bar"><i class="dot"></i><i class="dot"></i><i class="dot"></i><span class="frame-browser__url" id="qvUrl"></span></div>
              <div class="frame-browser__view"><img id="qvDesktop" alt=""></div>
            </div>
          </div>
          <div class="qv__panel" data-panel="mobile">
            <div class="frame-phone"><img id="qvMobile" alt=""></div>
          </div>
          <p class="qv__hint" id="qvHint"></p>
        </div>
        <div class="qv__info">
          <span class="qv__label" id="qvLabel"></span>
          <h3 id="qvTitle"></h3>
          <span class="qv__year" id="qvYear"></span>
          <p id="qvDesc"></p>
          <div class="qv__tags" id="qvTags"></div>
          <div class="qv__actions">
            <a class="qv__btn qv__btn--primary" id="qvLive" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i> Voir le site en ligne</a>
            <a class="qv__btn qv__btn--ghost" id="qvDetail"><i class="fas fa-info-circle"></i> Détails du projet</a>
          </div>
        </div>
      </div>`;
    document.body.appendChild(qv);
    const $q = (id) => qv.querySelector("#" + id);
    let lastFocus = null;

    let deskHint = "";
    function showTab(name) {
        $q("qvHint").textContent = name === "mobile" ? "Page d'accueil sur téléphone" : deskHint;
        qv.querySelectorAll(".qv__tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
        qv.querySelectorAll(".qv__panel").forEach((p) => p.classList.toggle("active", p.dataset.panel === name));
    }

    function open(card) {
        const slug = card.dataset.preview;
        const tall = card.hasAttribute("data-tall");
        const live = card.dataset.live;
        const cs = getComputedStyle(card);
        const dialog = qv.querySelector(".qv__dialog");
        dialog.style.setProperty("--c1", cs.getPropertyValue("--c1").trim());
        dialog.style.setProperty("--c2", cs.getPropertyValue("--c2").trim());

        $q("qvDesktop").src = `assets/images/previews/${slug}-${tall ? "full" : "desktop"}.webp`;
        $q("qvDesktop").alt = "Capture ordinateur de " + card.querySelector("h3").textContent;
        $q("qvMobile").src = `assets/images/previews/${slug}-mobile.webp`;
        $q("qvMobile").alt = "Capture mobile de " + card.querySelector("h3").textContent;
        $q("qvUrl").textContent = live.replace(/^https?:\/\//, "").replace(/\/$/, "");
        deskHint = tall ? "Faites défiler la capture pour voir la page" : "Page d'accueil sur ordinateur";
        $q("qvLabel").textContent = card.querySelector(".pcard__badge").textContent;
        $q("qvTitle").textContent = card.querySelector("h3").textContent;
        $q("qvYear").innerHTML = card.querySelector(".pcard__year").innerHTML;
        $q("qvDesc").textContent = card.querySelector(".pcard__body p").textContent;
        $q("qvTags").innerHTML = Array.from(card.querySelectorAll(".pcard__tags span")).map((t) => `<span>${esc(t.textContent)}</span>`).join("");
        $q("qvLive").href = live;
        $q("qvDetail").href = card.querySelector(".pcard__link").getAttribute("href");
        qv.querySelector(".frame-browser__view").scrollTop = 0;
        showTab("desktop");

        lastFocus = document.activeElement;
        qv.classList.add("is-open");
        qv.setAttribute("aria-hidden", "false");
        document.body.classList.add("qv-lock");
        qv.querySelector(".qv__close").focus();
    }

    function close() {
        qv.classList.remove("is-open");
        qv.setAttribute("aria-hidden", "true");
        document.body.classList.remove("qv-lock");
        if (lastFocus) lastFocus.focus();
    }

    cards.forEach((card) => {
        card.querySelector("[data-quick]").addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            open(card);
        });
    });
    qv.addEventListener("click", (e) => {
        if (e.target.closest("[data-close]")) close();
        const tab = e.target.closest(".qv__tab");
        if (tab) showTab(tab.dataset.tab);
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && qv.classList.contains("is-open")) close();
    });
})();
