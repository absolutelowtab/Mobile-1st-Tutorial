/* ============================================
   MOBILE FIRST GUIDE - COMPLETE JAVASCRIPT
   Анимации, интерактив и логика для учебника
   Использует: anime.js, particles.js, Bootstrap 5
   ============================================ */

// Основная функция, которая запускается после загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('📱 Mobile First Guide загружен!');
    
    // Инициализация всех модулей
    initParticles();
    initAnimations();
    initNavigation();
    initAccordionAnimations();
    initScenarioLoader();
    initProgressTracker();
    initInteractiveElements();
    initCodeExamples();
    initScrollAnimations();
    initMobileMenu();
    initQuizModal();
    initVideoModal();
    initCheatSheet();
});

/* ========== 1. ИНИЦИАЛИЗАЦИЯ PARTICLES.JS ========== */
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#4dabf7'
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.5,
                    random: true
                },
                size: {
                    value: 3,
                    random: true
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#4dabf7',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    }
                },
                modes: {
                    grab: {
                        distance: 200,
                        line_linked: {
                            opacity: 0.3
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
        
        console.log('✨ Частицы инициализированы');
    }
}

/* ========== 2. ОСНОВНЫЕ АНИМАЦИИ ========== */
function initAnimations() {
    // Анимация заголовка в герое
    const heroTitle = document.querySelector('.animate-typing');
    if (heroTitle) {
        anime({
            targets: heroTitle,
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 1000,
            easing: 'easeOutCubic',
            delay: 300
        });
    }
    
    // Анимация подзаголовка
    const heroSubtitle = document.querySelector('.lead');
    if (heroSubtitle) {
        anime({
            targets: heroSubtitle,
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 800,
            easing: 'easeOutCubic',
            delay: 800
        });
    }
    
    // Анимация кнопок в герое
    const heroButtons = document.querySelectorAll('.hero-actions .btn');
    heroButtons.forEach((btn, index) => {
        anime({
            targets: btn,
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 600,
            easing: 'easeOutCubic',
            delay: 1000 + (index * 200)
        });
    });
    
    // Анимация устройств в герое
    const mobileDevice = document.querySelector('.mobile-device');
    const desktopDevice = document.querySelector('.desktop-device');
    
    if (mobileDevice && desktopDevice) {
        anime({
            targets: [mobileDevice, desktopDevice],
            opacity: [0, 1],
            scale: [0.8, 1],
            duration: 1200,
            easing: 'easeOutElastic(1, .6)',
            delay: 1500
        });
        
        // Плавающая анимация для устройств
        anime({
            targets: mobileDevice,
            translateY: [0, -15],
            duration: 3000,
            direction: 'alternate',
            loop: true,
            easing: 'easeInOutSine'
        });
        
        anime({
            targets: desktopDevice,
            translateY: [0, 15],
            duration: 2500,
            direction: 'alternate',
            loop: true,
            easing: 'easeInOutSine',
            delay: 500
        });
    }
    
    // Анимация стрелки
    const arrow = document.querySelector('.comparison-arrow i');
    if (arrow) {
        anime({
            targets: arrow,
            translateX: [0, 10, 0],
            duration: 2000,
            loop: true,
            easing: 'easeInOutSine'
        });
    }
}

/* ========== 3. НАВИГАЦИЯ И ПРОКРУТКА ========== */
function initNavigation() {
    const navbar = document.querySelector('.glass-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // Эффект скролла для навигации
    window.addEventListener('scroll', function() {
        // Добавляем/убираем класс при скролле
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Подсветка активного раздела
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // Плавная прокрутка для всех ссылок навигации
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Закрываем мобильное меню если открыто
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        });
    });
}

/* ========== 4. АНИМАЦИИ АККОРДЕОНА ========== */
function initAccordionAnimations() {
    const accordionButtons = document.querySelectorAll('.accordion-button');
    
    accordionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-bs-target');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement && targetElement.classList.contains('show')) {
                // Анимация закрытия
                anime({
                    targets: targetElement.querySelector('.accordion-body'),
                    opacity: [1, 0],
                    height: [targetElement.querySelector('.accordion-body').scrollHeight, 0],
                    duration: 300,
                    easing: 'easeInOutQuad'
                });
            } else if (targetElement) {
                // Анимация открытия
                const body = targetElement.querySelector('.accordion-body');
                anime({
                    targets: body,
                    opacity: [0, 1],
                    height: [0, body.scrollHeight],
                    duration: 400,
                    easing: 'easeOutQuad'
                });
            }
        });
    });
}

/* ========== 5. ЗАГРУЗКА СЦЕНАРИЕВ ========== */
function initScenarioLoader() {
    const loadMoreBtn = document.getElementById('loadMoreScenarios');
    
    if (!loadMoreBtn) return;
    
    const additionalScenarios = [
        {
            icon: 'fas fa-bed',
            title: 'Сценарий 3: Перед сном в кровати',
            tag: 'Расслабление',
            problems: [
                'Низкая освещенность',
                'Уставшие глаза',
                'Минимальная концентрация',
                'Хочется быстро найти и закрыть'
            ],
            solutions: [
                'Темная тема по умолчанию',
                'Минималистичный интерфейс',
                'Крупный читаемый шрифт',
                'Отсутствие ярких цветов'
            ]
        },
        {
            icon: 'fas fa-coffee',
            title: 'Сценарий 4: Утренний кофе',
            tag: 'Спешка',
            problems: [
                'Мало времени',
                'Одна рука занята',
                'Не проснулся полностью',
                'Нужно быстро найти информацию'
            ],
            solutions: [
                'Минимальное количество шагов',
                'Голосовой поиск',
                'Быстрая навигация',
                'Автозаполнение форм'
            ]
        },
        {
            icon: 'fas fa-shopping-cart',
            title: 'Сценарий 5: Покупки в магазине',
            tag: 'Мультизадачность',
            problems: [
                'Тележка в одной руке',
                'Нужно сравнить цены',
                'Плохой сигнал в помещении',
                'Ограниченное время'
            ],
            solutions: [
                'Оффлайн-доступ к корзине',
                'Сканирование QR-кодов',
                'Быстрое сравнение',
                'Сохранение для просмотра позже'
            ]
        }
    ];
    
    loadMoreBtn.addEventListener('click', function() {
        // Создаем новые карточки сценариев
        const scenariosContainer = document.querySelector('.scenarios-container');
        
        additionalScenarios.forEach(scenario => {
            const scenarioHTML = `
                <div class="scenario-card">
                    <div class="scenario-header">
                        <div class="scenario-icon">
                            <i class="${scenario.icon} fa-2x"></i>
                        </div>
                        <h3>${scenario.title}</h3>
                        <span class="scenario-tag">${scenario.tag}</span>
                    </div>
                    <div class="scenario-body">
                        <div class="row">
                            <div class="col-md-6">
                                <h5>Проблемы:</h5>
                                <ul>
                                    ${scenario.problems.map(problem => 
                                        `<li><i class="fas fa-exclamation-circle"></i> ${problem}</li>`
                                    ).join('')}
                                </ul>
                            </div>
                            <div class="col-md-6">
                                <h5>Решения:</h5>
                                <div class="requirements">
                                    ${scenario.solutions.map(solution => 
                                        `<div class="requirement">
                                            <i class="fas fa-check-circle text-success"></i>
                                            <span>${solution}</span>
                                        </div>`
                                    ).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = scenarioHTML.trim();
            const newScenario = tempDiv.firstChild;
            
            // Анимация появления
            anime({
                targets: newScenario,
                opacity: [0, 1],
                translateY: [50, 0],
                duration: 600,
                easing: 'easeOutCubic'
            });
            
            scenariosContainer.insertBefore(newScenario, loadMoreBtn.parentNode);
        });
        
        // Меняем кнопку на неактивную
        loadMoreBtn.innerHTML = '<i class="fas fa-check-circle me-2"></i>Все сценарии загружены';
        loadMoreBtn.classList.remove('btn-outline-light');
        loadMoreBtn.classList.add('btn-success');
        loadMoreBtn.disabled = true;
        
        // Анимация кнопки
        anime({
            targets: loadMoreBtn,
            scale: [1, 1.1, 1],
            duration: 600,
            easing: 'easeInOutQuad'
        });
    });
}

/* ========== 6. МОДАЛЬНОЕ ОКНО ВИДЕО ========== */
function initVideoModal() {
    const videoModal = document.getElementById('videoModal');
    
    if (!videoModal) return;
    
    videoModal.addEventListener('show.bs.modal', function() {
        // Просто показываем модальное окно с сообщением
        console.log('🎬 Видео-модалка открыта');
        
        // Можно добавить дополнительную анимацию
        anime({
            targets: videoModal.querySelector('.modal-content'),
            scale: [0.9, 1],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutBack'
        });
    });
}

/* ========== 7. ШПАРГАЛКА ========== */
function initCheatSheet() {
    const cheatSheetModal = document.getElementById('cheatSheetModal');
    
    if (!cheatSheetModal) return;
    
    // Добавляем обработчик для кнопки печати
    cheatSheetModal.addEventListener('show.bs.modal', function() {
        // Анимация появления
        anime({
            targets: this.querySelector('.modal-content'),
            scale: [0.9, 1],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutBack'
        });
    });
}

// Функция для печати шпаргалки
function printCheatSheet() {
    const printContent = document.querySelector('.cheat-sheet-section').parentElement.innerHTML;
    const originalContent = document.body.innerHTML;
    
    document.body.innerHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Mobile First Шпаргалка</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    line-height: 1.6;
                    padding: 20px;
                    color: #333;
                }
                h1 { color: #4dabf7; }
                h2 { color: #228be6; }
                h3 { color: #0056b3; }
                code {
                    background: #f4f4f4;
                    padding: 2px 5px;
                    border-radius: 3px;
                }
                pre {
                    background: #f4f4f4;
                    padding: 10px;
                    border-radius: 5px;
                    overflow-x: auto;
                }
                .section {
                    margin-bottom: 20px;
                    page-break-inside: avoid;
                }
                @media print {
                    body { font-size: 12px; }
                    .no-print { display: none; }
                }
            </style>
        </head>
        <body>
            <h1>📱 Mobile First Шпаргалка</h1>
            <p><em>Распечатай и используй при разработке!</em></p>
            ${printContent}
            <div class="no-print">
                <hr>
                <p style="text-align: center; color: #666;">
                    &copy; 2026 Mobile First Guide
                </p>
            </div>
        </body>
        </html>
    `;
    
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload();
}

/* ========== 8. ТРЕКЕР ПРОГРЕССА ========== */
function initProgressTracker() {
    const sections = document.querySelectorAll('section[id]');
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-tracker';
    progressBar.style.cssText = `
        position: fixed;
        right: 20px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 1000;
        display: none;
    `;
    
    if (window.innerWidth > 992) {
        sections.forEach((section, index) => {
            const dot = document.createElement('a');
            dot.href = `#${section.id}`;
            dot.className = 'progress-dot';
            dot.style.cssText = `
                display: block;
                width: 12px;
                height: 12px;
                background: rgba(255, 255, 255, 0.2);
                border-radius: 50%;
                margin: 10px 0;
                transition: all 0.3s ease;
                position: relative;
            `;
            
            dot.addEventListener('mouseenter', function() {
                const label = document.createElement('span');
                label.className = 'progress-label';
                label.textContent = section.querySelector('h2')?.textContent || `Раздел ${index + 1}`;
                label.style.cssText = `
                    position: absolute;
                    right: 20px;
                    top: 50%;
                    transform: translateY(-50%);
                    background: rgba(0, 0, 0, 0.8);
                    color: white;
                    padding: 5px 10px;
                    border-radius: 4px;
                    font-size: 12px;
                    white-space: nowrap;
                `;
                this.appendChild(label);
            });
            
            dot.addEventListener('mouseleave', function() {
                const label = this.querySelector('.progress-label');
                if (label) label.remove();
            });
            
            progressBar.appendChild(dot);
        });
        
        document.body.appendChild(progressBar);
        
        // Показываем трекер при скролле
        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                progressBar.style.display = 'block';
                
                // Подсвечиваем активную точку
                const dots = progressBar.querySelectorAll('.progress-dot');
                let currentSection = '';
                
                sections.forEach((section, index) => {
                    const rect = section.getBoundingClientRect();
                    if (rect.top <= window.innerHeight / 2) {
                        currentSection = section.id;
                    }
                });
                
                dots.forEach((dot, index) => {
                    if (dot.getAttribute('href') === `#${currentSection}`) {
                        dot.style.background = '#4dabf7';
                        dot.style.transform = 'scale(1.5)';
                    } else {
                        dot.style.background = 'rgba(255, 255, 255, 0.2)';
                        dot.style.transform = 'scale(1)';
                    }
                });
            } else {
                progressBar.style.display = 'none';
            }
        });
    }
}

/* ========== 9. ИНТЕРАКТИВНЫЕ ЭЛЕМЕНТЫ ========== */
function initInteractiveElements() {
    // Интерактивные карточки
    const cards = document.querySelectorAll('.info-card, .principle-card, .scenario-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.02,
                duration: 300,
                easing: 'easeOutCubic'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 300,
                easing: 'easeOutCubic'
            });
        });
    });
    
    // Интерактивные кнопки
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Эффект ripple
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.7);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Анимация для чекбоксов в чек-листе
    const checkboxes = document.querySelectorAll('.form-check-input');
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const label = this.nextElementSibling;
            
            if (this.checked) {
                anime({
                    targets: label,
                    color: ['#adb5bd', '#51cf66'],
                    duration: 300,
                    easing: 'easeOutCubic'
                });
                
                anime({
                    targets: this,
                    scale: [1, 1.2, 1],
                    duration: 400,
                    easing: 'easeInOutElastic(1, .6)'
                });
            } else {
                anime({
                    targets: label,
                    color: ['#51cf66', '#adb5bd'],
                    duration: 300,
                    easing: 'easeOutCubic'
                });
            }
        });
    });
}

/* ========== 10. ПРИМЕРЫ КОДА ========== */
function initCodeExamples() {
    // Подсветка кода при наведении
    const codeBlocks = document.querySelectorAll('pre');
    
    codeBlocks.forEach(block => {
        block.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                borderColor: ['rgba(255, 255, 255, 0.1)', 'rgba(77, 171, 247, 0.5)'],
                duration: 300,
                easing: 'easeOutCubic'
            });
        });
        
        block.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                borderColor: ['rgba(77, 171, 247, 0.5)', 'rgba(255, 255, 255, 0.1)'],
                duration: 300,
                easing: 'easeOutCubic'
            });
        });
    });
    
    // Интерактивные примеры Bootstrap
    const bootstrapDemo = document.querySelector('.bootstrap-demo');
    if (bootstrapDemo) {
        const demoButtons = bootstrapDemo.querySelectorAll('.btn');
        
        demoButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Анимация нажатия
                anime({
                    targets: this,
                    scale: [1, 0.95, 1],
                    duration: 200,
                    easing: 'easeInOutQuad'
                });
                
                // Показываем подсказку
                const tooltip = document.createElement('div');
                tooltip.className = 'demo-tooltip';
                tooltip.textContent = 'Это пример адаптивной кнопки Bootstrap!';
                tooltip.style.cssText = `
                    position: absolute;
                    background: rgba(0, 0, 0, 0.9);
                    color: white;
                    padding: 8px 12px;
                    border-radius: 6px;
                    font-size: 12px;
                    z-index: 1000;
                    white-space: nowrap;
                    pointer-events: none;
                `;
                
                const rect = this.getBoundingClientRect();
                tooltip.style.left = rect.left + 'px';
                tooltip.style.top = rect.top - 40 + 'px';
                
                document.body.appendChild(tooltip);
                
                // Анимация появления и исчезновения
                anime({
                    targets: tooltip,
                    opacity: [0, 1],
                    translateY: [10, 0],
                    duration: 300,
                    easing: 'easeOutCubic',
                    complete: function() {
                        setTimeout(() => {
                            anime({
                                targets: tooltip,
                                opacity: [1, 0],
                                translateY: [0, -10],
                                duration: 300,
                                easing: 'easeInCubic',
                                complete: function() {
                                    tooltip.remove();
                                }
                            });
                        }, 1500);
                    }
                });
            });
        });
    }
}

/* ========== 11. АНИМАЦИИ ПРИ СКРОЛЛЕ ========== */
function initScrollAnimations() {
    // Наблюдатель за элементами
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Анимация для секций
                if (entry.target.classList.contains('section-card')) {
                    anime({
                        targets: entry.target,
                        opacity: [0.5, 1],
                        translateY: [50, 0],
                        duration: 800,
                        easing: 'easeOutCubic'
                    });
                }
                
                // Анимация для карточек
                const cards = entry.target.querySelectorAll('.info-card, .principle-card, .scenario-card');
                cards.forEach((card, index) => {
                    anime({
                        targets: card,
                        opacity: [0, 1],
                        translateY: [30, 0],
                        duration: 600,
                        delay: index * 100,
                        easing: 'easeOutCubic'
                    });
                });
                
                // Анимация для заголовков
                const headings = entry.target.querySelectorAll('h2, h3, h4');
                headings.forEach((heading, index) => {
                    anime({
                        targets: heading,
                        opacity: [0, 1],
                        translateX: [-20, 0],
                        duration: 600,
                        delay: index * 100,
                        easing: 'easeOutCubic'
                    });
                });
                
                // Отключаем наблюдение после анимации
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Начинаем наблюдать за всеми секциями
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

/* ========== 12. МОБИЛЬНОЕ МЕНЮ ========== */
function initMobileMenu() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            
            if (!isExpanded) {
                // Анимация открытия меню
                anime({
                    targets: navbarCollapse,
                    height: [0, navbarCollapse.scrollHeight],
                    opacity: [0, 1],
                    duration: 400,
                    easing: 'easeOutCubic'
                });
            }
        });
        
        // Bootstrap сам управляет состоянием, но добавим анимацию закрытия
        navbarCollapse.addEventListener('hide.bs.collapse', function() {
            anime({
                targets: this,
                height: [this.scrollHeight, 0],
                opacity: [1, 0],
                duration: 300,
                easing: 'easeInCubic'
            });
        });
    }
}

/* ========== 13. МОДАЛЬНОЕ ОКНО КВИЗА ========== */
function initQuizModal() {
    const quizModal = document.getElementById('quizModal');
    const startQuizBtn = document.querySelector('[data-bs-target="#quizModal"]');
    
    if (!quizModal || !startQuizBtn) return;
    
    // Создаем контент для модального окна квиза
    const quizContent = `
        <div class="quiz-container">
            <h4 class="mb-4">Проверка знаний: Mobile First</h4>
            
            <div class="quiz-question mb-4">
                <p class="fw-bold mb-3">1. Что такое Mobile First подход?</p>
                <div class="form-check mb-2">
                    <input class="form-check-input" type="radio" name="q1" id="q1a1">
                    <label class="form-check-label" for="q1a1">
                        Просто адаптация desktop версии под мобильные
                    </label>
                </div>
                <div class="form-check mb-2">
                    <input class="form-check-input" type="radio" name="q1" id="q1a2">
                    <label class="form-check-label" for="q1a2">
                        Сначала проектирование для мобильных, потом улучшение для больших экранов
                    </label>
                </div>
                <div class="form-check mb-2">
                    <input class="form-check-input" type="radio" name="q1" id="q1a3">
                    <label class="form-check-label" for="q1a3">
                        Отдельная мобильная версия сайта
                    </label>
                </div>
            </div>
            
            <div class="quiz-question mb-4">
                <p class="fw-bold mb-3">2. Какой размер кнопки минимально допустим для touch-устройств?</p>
                <div class="form-check mb-2">
                    <input class="form-check-input" type="radio" name="q2" id="q2a1">
                    <label class="form-check-label" for="q2a1">
                        24×24 пикселя
                    </label>
                </div>
                <div class="form-check mb-2">
                    <input class="form-check-input" type="radio" name="q2" id="q2a2">
                    <label class="form-check-label" for="q2a2">
                        44×44 пикселя
                    </label>
                </div>
                <div class="form-check mb-2">
                    <input class="form-check-input" type="radio" name="q2" id="q2a3">
                    <label class="form-check-label" for="q2a3">
                        32×32 пикселя
                    </label>
                </div>
            </div>
            
            <div class="quiz-question mb-4">
                <p class="fw-bold mb-3">3. Какой тип медиазапросов используется в Mobile First?</p>
                <div class="form-check mb-2">
                    <input class="form-check-input" type="radio" name="q3" id="q3a1">
                    <label class="form-check-label" for="q3a1">
                        max-width
                    </label>
                </div>
                <div class="form-check mb-2">
                    <input class="form-check-input" type="radio" name="q3" id="q3a2">
                    <label class="form-check-label" for="q3a2">
                        min-width
                    </label>
                </div>
                <div class="form-check mb-2">
                    <input class="form-check-input" type="radio" name="q3" id="q3a3">
                    <label class="form-check-label" for="q3a3">
                        orientation
                    </label>
                </div>
            </div>
            
            <button class="btn btn-primary" id="submitQuiz">
                <i class="fas fa-paper-plane me-2"></i>Проверить ответы
            </button>
        </div>
    `;
    
    // Добавляем контент при открытии модального окна
    quizModal.addEventListener('show.bs.modal', function() {
        const modalBody = this.querySelector('.modal-body');
        if (modalBody) {
            modalBody.innerHTML = quizContent;
            
            // Обработка отправки квиза
            setTimeout(() => {
                const submitBtn = modalBody.querySelector('#submitQuiz');
                if (submitBtn) {
                    submitBtn.addEventListener('click', function() {
                        checkQuizAnswers(modalBody);
                    });
                }
            }, 100);
        }
    });
}

function checkQuizAnswers(modalBody) {
    const answers = {
        q1: 'q1a2',
        q2: 'q2a2',
        q3: 'q3a2'
    };
    
    let score = 0;
    
    // Проверяем ответы
    Object.keys(answers).forEach(question => {
        const selected = modalBody.querySelector(`input[name="${question}"]:checked`);
        if (selected && selected.id === answers[question]) {
            score++;
            
            // Подсвечиваем правильный ответ зеленым
            const label = selected.nextElementSibling;
            anime({
                targets: label,
                color: ['inherit', '#51cf66'],
                duration: 300,
                easing: 'easeOutCubic'
            });
        }
    });
    
    // Показываем результат
    const resultHTML = `
        <div class="quiz-result text-center p-4">
            <h4 class="mb-3">Результаты теста</h4>
            <div class="result-score display-4 fw-bold mb-3">${score}/3</div>
            <div class="result-message mb-4">
                ${score === 3 ? 'Отлично! Вы прекрасно поняли тему!' :
                  score === 2 ? 'Хорошо! Но есть что повторить.' :
                  'Попробуйте еще раз изучить материал.'}
            </div>
            <button class="btn btn-outline-light" data-bs-dismiss="modal">
                Закрыть и продолжить обучение
            </button>
        </div>
    `;
    
    modalBody.innerHTML = resultHTML;
    
    // Анимация результата
    anime({
        targets: modalBody.querySelector('.result-score'),
        scale: [0.5, 1],
        rotate: [-180, 0],
        duration: 800,
        easing: 'easeOutElastic(1, .6)'
    });
}

/* ========== 14. ДОПОЛНИТЕЛЬНЫЕ ФУНКЦИИ ========== */
// Обработка отправки формы (если будет добавлена)
const forms = document.querySelectorAll('form');
forms.forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Анимация отправки
        const submitBtn = this.querySelector('button[type="submit"]');
        if (submitBtn) {
            anime({
                targets: submitBtn,
                scale: [1, 0.95, 1],
                duration: 300,
                easing: 'easeInOutQuad'
            });
        }
        
        // Имитация отправки
        setTimeout(() => {
            alert('Форма успешно отправлена! (Это демо)');
        }, 500);
    });
});

// Инициализация tooltips Bootstrap
const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
const tooltipList = tooltipTriggerList.map(function(tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

// Анимация для всех иконок Font Awesome
const icons = document.querySelectorAll('i');
icons.forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        anime({
            targets: this,
            scale: [1, 1.2],
            duration: 200,
            easing: 'easeOutCubic'
        });
    });
    
    icon.addEventListener('mouseleave', function() {
        anime({
            targets: this,
            scale: [1.2, 1],
            duration: 200,
            easing: 'easeOutCubic'
        });
    });
});

/* ========== 15. ОПТИМИЗАЦИЯ ПРОИЗВОДИТЕЛЬНОСТИ ========== */
// Debounce функция для оптимизации обработки скролла
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Оптимизированный обработчик скролла
window.addEventListener('scroll', debounce(function() {
    // Логика, которая не должна выполняться слишком часто
}, 100));

// Lazy loading для изображений
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

/* ========== 16. ОБРАБОТЧИКИ ОШИБОК ========== */
window.addEventListener('error', function(e) {
    console.error('Произошла ошибка:', e.error);
});

// Глобальный обработчик необработанных промисов
window.addEventListener('unhandledrejection', function(e) {
    console.error('Необработанный промис:', e.reason);
});

/* ========== 17. СЛУЖЕБНЫЕ ФУНКЦИИ ========== */
// Функция для проверки поддержки WebP
function checkWebPSupport() {
    return new Promise((resolve) => {
        const webP = new Image();
        webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
        webP.onload = webP.onerror = function() {
            resolve(webP.height === 2);
        };
    });
}

// Функция для определения типа устройства
function getDeviceType() {
    const ua = navigator.userAgent;
    if (/mobile/i.test(ua)) return 'mobile';
    if (/tablet/i.test(ua)) return 'tablet';
    return 'desktop';
}

// Сохраняем тип устройства в data-атрибут body
document.body.dataset.device = getDeviceType();

// Функция для проверки касаний
function isTouchDevice() {
    return 'ontouchstart' in window || 
           navigator.maxTouchPoints > 0 || 
           navigator.msMaxTouchPoints > 0;
}

// Добавляем соответствующий класс на body
if (isTouchDevice()) {
    document.body.classList.add('touch-device');
} else {
    document.body.classList.add('no-touch-device');
}

/* ========== 18. АНИМАЦИЯ ЗАГРУЗКИ ========== */
// Показываем анимацию загрузки пока не загрузится весь контент
window.addEventListener('load', function() {
    // Скрываем лоадер
    const loader = document.querySelector('.loading-spinner');
    if (loader) {
        anime({
            targets: loader,
            opacity: [1, 0],
            duration: 500,
            easing: 'easeOutCubic',
            complete: function() {
                loader.style.display = 'none';
            }
        });
    }
    
    // Финальная анимация после полной загрузки
    anime({
        targets: 'body',
        opacity: [0, 1],
        duration: 300,
        easing: 'easeInOutQuad'
    });
    
    console.log('🚀 Страница полностью загружена!');
});

// Добавляем CSS для анимации ripple
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .confetti {
        pointer-events: none;
    }
    
    .loading-spinner {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 9999;
    }
    
    /* Дополнительные стили для шпаргалки */
    .cheat-sheet-section {
        transition: all 0.3s ease;
    }
    
    .cheat-sheet-section:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    }
    
    .progress-tracker {
        transition: opacity 0.3s ease;
    }
`;
document.head.appendChild(style);

/* ========== 19. КОНФЕТТИ ЭФФЕКТ ========== */
// Создаем функцию для конфетти эффекта (если захотим добавить позже)
function createConfetti() {
    const colors = ['#4dabf7', '#ff6b6b', '#51cf66', '#ffd43b', '#9775fa'];
    
    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '9999';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        
        document.body.appendChild(confetti);
        
        // Анимация падения с помощью anime.js
        anime({
            targets: confetti,
            translateY: [0, window.innerHeight + 100],
            translateX: [0, (Math.random() - 0.5) * 200],
            rotate: [0, Math.random() * 360],
            duration: 2000 + Math.random() * 2000,
            easing: 'easeInQuad',
            complete: function(anim) {
                confetti.remove();
            }
        });
    }
}

// Функция для запуска конфетти (можно вызвать из консоли или добавить кнопку)
window.showConfetti = createConfetti;