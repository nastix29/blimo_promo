// 1. Шапка: при прокрутке страницы добавляем белый фон
var header = document.querySelector('.header');

window.addEventListener('scroll', function () {
    if (window.scrollY > 80) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});


// 2. Бургер-меню (на планшете и телефоне)
var burger = document.getElementById('burger');
var menu = document.querySelector('.menu');

burger.addEventListener('click', function () {
    menu.classList.toggle('open');
});

// закрываем меню, когда нажали на пункт
var menuLinks = document.querySelectorAll('.menu a');
for (var i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener('click', function () {
        menu.classList.remove('open');
    });
}


// 3. Плавное появление блоков при прокрутке
// когда элемент появляется на экране, добавляем ему класс visible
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


// 4. Уведомления возле ноутбука появляются по очереди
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


// 5. Счетчики: числа растут от 0 до нужного значения
var numbers = document.querySelectorAll('[data-number]');

function countUp(el) {
    var target = Number(el.getAttribute('data-number'));
    var current = 0;
    var step = Math.ceil(target / 40); // примерно 40 шагов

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


// 6. Вопросы и ответы: открываем ответ по клику
var faqItems = document.querySelectorAll('.faq-item');

for (var i = 0; i < faqItems.length; i++) {
    faqItems[i].addEventListener('click', function () {
        this.classList.toggle('open');
    });
}
