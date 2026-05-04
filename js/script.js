// Чекаємо повного завантаження структури сторінки
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('menu-btn');
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('menu-icon');

    // Перевіряємо, чи існують елементи на сторінці, щоб уникнути помилок
    if (btn && menu) {
        btn.addEventListener('click', () => {
            // Перемикаємо видимість меню
            menu.classList.toggle('hidden');
            
            // Анімація іконки (зміна між "бургером" та "хрестиком")
            if (menu.classList.contains('hidden')) {
                icon.setAttribute('d', 'M4 6h16M4 12h16m-7 6h7');
            } else {
                icon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
            }
        });
    }
});

function toggleFAQ(button) {
    const parent = button.parentElement;
    const content = button.nextElementSibling;
    const arrow = button.querySelector('.icon-arrow');
    
    // Перевіряємо, чи цей елемент вже відкритий
    const isOpen = !content.classList.contains('max-h-0');

    // Закриваємо всі інші відкриті вкладки
    document.querySelectorAll('.faq-content').forEach((el) => {
        el.style.maxHeight = null;
        el.classList.add('max-h-0');
        el.parentElement.classList.remove('bg-white', 'shadow-xl', 'border-indigo-100');
        el.previousElementSibling.querySelector('.icon-arrow').style.transform = 'rotate(0deg)';
    });

    // Якщо натиснутий елемент був закритий — відкриваємо його
    if (!isOpen) {
        content.classList.remove('max-h-0');
        content.style.maxHeight = content.scrollHeight + "px";
        parent.classList.add('bg-white', 'shadow-xl', 'border-indigo-100');
        parent.classList.remove('bg-slate-50/30');
        arrow.style.transform = 'rotate(45deg)'; // Плюс перетворюється на хрестик
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.querySelector('input[placeholder="Пошук терміна..."]');
    const termCards = document.querySelectorAll('.term-card');
    const categoryHeaders = document.querySelectorAll('h3');

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();

        termCards.forEach(card => {
            const title = card.querySelector('h4').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();

            if (title.includes(query) || description.includes(query)) {
                card.style.display = 'block';
                // Додаємо невеликий ефект появи
                card.style.opacity = '1';
            } else {
                card.style.display = 'none';
                card.style.opacity = '0';
            }
        });

        // Ховаємо заголовки категорій, якщо в них немає видимих карток
        categoryHeaders.forEach(header => {
            const sectionWrapper = header.parentElement;
            // Знаходимо всі картки після цього заголовка до наступного заголовка
            let hasVisibleCards = false;
            let nextEl = sectionWrapper.nextElementSibling;

            while (nextEl && !nextEl.classList.contains('lg:col-span-3')) {
                if (nextEl.style.display !== 'none') {
                    hasVisibleCards = true;
                    break;
                }
                nextEl = nextEl.nextElementSibling;
            }

            header.style.display = hasVisibleCards || query === "" ? 'flex' : 'none';
        });
    });
});

function openTab(evt, tabName) {
        // Оголошення змінних
        var i, tabcontent, tablinks;

        // Сховати весь контент табів
        tabcontent = document.getElementsByClassName("tab-content");
        for (i = 0; i < tabcontent.length; i++) {
            tabcontent[i].classList.add("hidden");
            tabcontent[i].classList.remove("block");
        }

        // Прибрати клас 'active' з усіх кнопок
        tablinks = document.getElementsByClassName("tab-btn");
        for (i = 0; i < tablinks.length; i++) {
            tablinks[i].classList.remove("active", "border-indigo-600", "text-indigo-600", "bg-white");
            tablinks[i].classList.add("border-transparent", "text-slate-500");
        }

        // Показати поточний таб і додати клас 'active' кнопці, яка його викликала
        document.getElementById(tabName).classList.remove("hidden");
        document.getElementById(tabName).classList.add("block");
        evt.currentTarget.classList.add("active", "border-indigo-600", "text-indigo-600", "bg-white");
        evt.currentTarget.classList.remove("border-transparent", "text-slate-500");
    }