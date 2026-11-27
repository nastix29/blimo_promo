var header = document.querySelector('.header');

window.addEventListener('scroll', function () {
    if (window.scrollY > 80) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

var burger = document.getElementById('burger');
var menu = document.querySelector('.menu');

burger.addEventListener('click', function () {
    menu.classList.toggle('open');
});

var menuLinks = document.querySelectorAll('.menu a');
for (var i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener('click', function () {
        menu.classList.remove('open');
    });
}


var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 });

var animItems = document.querySelectorAll('.reveal, .steps-line');
for (var i = 0; i < animItems.length; i++) {
    observer.observe(animItems[i]);
}

var notes = document.querySelectorAll('.note');
var notesShown = false;

var notesObserver = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting && notesShown == false) {
        notesShown = true;
        for (let i = 0; i < notes.length; i++) {
            setTimeout(function () {
                notes[i].classList.add('visible');
            }, 500 + i * 400);
        }
    }
}, { threshold: 0.3 });

notesObserver.observe(document.querySelector('.care-right'));

var numbers = document.querySelectorAll('[data-number]');

function countUp(el) {
    var target = Number(el.getAttribute('data-number'));
    var current = 0;
    var step = Math.ceil(target / 40); 

    var timer = setInterval(function () {
        current = current + step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = current.toLocaleString('ru-RU');
    }, 30);
}

var countObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            countUp(entry.target);
            countObserver.unobserve(entry.target); // считаем только один раз
        }
    });
}, { threshold: 0.5 });

for (var i = 0; i < numbers.length; i++) {
    countObserver.observe(numbers[i]);
}


var faqItems = document.querySelectorAll('.faq-item');

for (var i = 0; i < faqItems.length; i++) {
    faqItems[i].addEventListener('click', function () {
        this.classList.toggle('open');
    });
}
