// ===== TÉMOIGNAGES SLIDER =====
(function() {
    const temoignages = document.querySelectorAll('.temoignage');
    const dots = document.querySelectorAll('.dot');
    if (!temoignages.length || !dots.length) return;

    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        temoignages.forEach(function(t) { t.classList.remove('active'); });
        dots.forEach(function(d) { d.classList.remove('active'); });
        temoignages[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    dots.forEach(function(dot) {
        dot.addEventListener('click', function() {
            showSlide(parseInt(dot.dataset.slide));
        });
    });

    function startAutoSlide() {
        slideInterval = setInterval(function() {
            currentSlide = (currentSlide + 1) % temoignages.length;
            showSlide(currentSlide);
        }, 5000);
    }

    function stopAutoSlide() {
        if (slideInterval) {
            clearInterval(slideInterval);
            slideInterval = null;
        }
    }

    startAutoSlide();

    var slider = document.querySelector('.temoignages-slider');
    if (slider) {
        slider.addEventListener('mouseenter', stopAutoSlide);
        slider.addEventListener('mouseleave', startAutoSlide);
    }
})();

// ===== COMPTEUR CHIFFRES CLÉS =====
(function() {
    const chiffres = document.querySelectorAll('.chiffre');
    if (!chiffres.length) return;
    let compteurLance = false;

    function animerCompteur() {
        chiffres.forEach(function(chiffre) {
            var cible = parseInt(chiffre.dataset.target);
            var duree = 2000;
            var increment = cible / (duree / 16);
            var actuel = 0;

            var timer = setInterval(function() {
                actuel += increment;
                if (actuel >= cible) {
                    chiffre.textContent = cible;
                    clearInterval(timer);
                } else {
                    chiffre.textContent = Math.floor(actuel);
                }
            }, 16);
        });
    }

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !compteurLance) {
                animerCompteur();
                compteurLance = true;
                observer.disconnect();
            }
        });
    }, { threshold: 0.5 });

    var sectionChiffres = document.querySelector('.chiffres');
    if (sectionChiffres) {
        observer.observe(sectionChiffres);
    }
})();
