// ========================================
// CarrotVisuals Website JavaScript
// ========================================

// Мобильное меню
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Вкладки модулей
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.getAttribute('data-tab');
        
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

// FAQ аккордеон
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        faqItems.forEach(i => i.classList.remove('active'));
        
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Анимация счётчиков
function animateCounter(element, target) {
    let count = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        count += increment;
        if (count >= target) {
            count = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(count) + (element.parentElement.querySelector('.stat-label').textContent.includes('Модулей') || element.parentElement.querySelector('.stat-label').textContent.includes('Легально') || element.parentElement.querySelector('.stat-label').textContent.includes('Банов') ? '+' : '');
    }, 30);
}

// Запуск анимации счётчиков при прокрутке
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach((stat, index) => {
                const target = parseInt(stat.getAttribute('data-count')) || 0;
                if (target > 0) {
                    setTimeout(() => animateCounter(stat, target), index * 200);
                }
            });
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    observer.observe(heroStats);
}

// Скачивание
function downloadLauncher() {
    alert('🚀 Загрузка лаунчера начнётся скоро!\n\nСпасибо за выбор CarrotVisuals! 🥕');
    // Здесь будет реальная ссылка на скачивание
    // window.location.href = '/downloads/CarrotVisuals_Launcher.exe';
}

function downloadJar() {
    alert('📦 Загрузка JAR файла начнётся скоро!\n\nНе забудьте установить Fabric! 🥕');
    // Здесь будет реальная ссылка на скачивание
    // window.location.href = '/downloads/CarrotVisuals.jar';
}

// Параллакс эффект для частиц
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const particles = document.querySelectorAll('.particle');
    
    particles.forEach((particle, index) => {
        const speed = (index + 1) * 0.5;
        particle.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Изменение навигации при прокрутке
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(26, 26, 46, 0.98)';
        navbar.style.boxShadow = '0 5px 30px rgba(255, 140, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(26, 26, 46, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Генерация дополнительных частиц
function createParticles() {
    const heroBackground = document.querySelector('.hero-background');
    if (!heroBackground) return;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        heroBackground.appendChild(particle);
    }
}

// Запуск после загрузки страницы
window.addEventListener('load', () => {
    createParticles();
    
    // Проверка поддержки WebGL
    if (!window.WebGLRenderingContext) {
        console.warn('WebGL не поддерживается. Некоторые эффекты могут не работать.');
    }
});

// Консольное сообщение
console.log('%c🥕 CarrotVisuals Website', 'color: #ff8c00; font-size: 24px; font-weight: bold;');
console.log('%cСпасибо за интерес к CarrotVisuals!', 'color: #fff; font-size: 14px;');
console.log('%cПрисоединяйтесь к Discord: discord.gg/carrotvisuals', 'color: #7289da; font-size: 14px;');

// PWA Service Worker (если нужен)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(registration => {
            console.log('ServiceWorker registration successful');
        }, err => {
            console.log('ServiceWorker registration failed: ', err);
        });
    });
}

// Аналитика (можно добавить Google Analytics или другую)
function trackEvent(category, action, label) {
    // Здесь можно добавить код для Google Analytics
    console.log('Event:', category, action, label);
}

// Отслеживание кликов по кнопкам скачивания
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('Download', 'Click', btn.textContent);
    });
});

// Формы (если будут добавлены)
function submitForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    const formData = new FormData(form);
    
    fetch('/api/submit', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        alert('✅ Отправлено успешно!');
        form.reset();
    })
    .catch(error => {
        alert('❌ Ошибка отправки: ' + error.message);
    });
}

// Защита от спама для форм
let formSubmitCount = 0;
let formSubmitTime = Date.now();

function checkFormSpam() {
    const now = Date.now();
    if (now - formSubmitTime < 1000) {
        formSubmitCount++;
        if (formSubmitCount > 3) {
            return false;
        }
    } else {
        formSubmitCount = 1;
        formSubmitTime = now;
    }
    return true;
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    console.log('CarrotVisuals Website loaded successfully! 🥕');
    
    // Расчёт дней подписки
    calculateSubscriptionDays();
});

// ========================================
// Система авторизации
// ========================================

// Открытие модального окна входа
function openLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
}

// Закрытие модального окна входа
function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

// Открытие модального окна регистрации
function openRegisterModal() {
    document.getElementById('registerModal').style.display = 'block';
}

// Закрытие модального окна регистрации
function closeRegisterModal() {
    document.getElementById('registerModal').style.display = 'none';
}

// Обработка входа
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    // Здесь будет запрос к серверу для проверки
    // Пока просто имитация
    if (username && password) {
        localStorage.setItem('carrotvisuals_user', username);
        localStorage.setItem('carrotvisuals_login_time', Date.now().toString());
        
        alert('✅ Добро пожаловать, ' + username + '!\\n\\nТеперь вы можете скачать мод!');
        closeLoginModal();
        
        // Обновляем отображение
        updateAuthUI();
    } else {
        alert('❌ Неверный логин или пароль!');
    }
}

// Обработка регистрации
function handleRegister(event) {
    event.preventDefault();
    
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const passwordConfirm = document.getElementById('registerPasswordConfirm').value;
    
    if (password !== passwordConfirm) {
        alert('❌ Пароли не совпадают!');
        return;
    }
    
    if (password.length < 6) {
        alert('❌ Пароль должен быть не менее 6 символов!');
        return;
    }
    
    // Здесь будет запрос к серверу для регистрации
    // Пока просто имитация
    localStorage.setItem('carrotvisuals_user', username);
    localStorage.setItem('carrotvisuals_email', email);
    localStorage.setItem('carrotvisuals_register_time', Date.now().toString());
    
    alert('✅ Регистрация успешна!\\n\\nДобро пожаловать в CarrotVisuals, ' + username + '!');
    closeRegisterModal();
    
    // Обновляем отображение
    updateAuthUI();
}

// Обновление интерфейса авторизации
function updateAuthUI() {
    const user = localStorage.getItem('carrotvisuals_user');
    if (user) {
        // Пользователь авторизован
        calculateSubscriptionDays();
    }
}

// Расчёт дней подписки
function calculateSubscriptionDays() {
    const registerTime = localStorage.getItem('carrotvisuals_register_time');
    const loginTime = localStorage.getItem('carrotvisuals_login_time');
    
    let startDate;
    
    if (registerTime) {
        startDate = parseInt(registerTime);
    } else if (loginTime) {
        startDate = parseInt(loginTime);
    } else {
        // Если нет данных - показываем 0
        updateSubscriptionDisplay(0);
        return;
    }
    
    const now = Date.now();
    const diffDays = Math.floor((now - startDate) / (1000 * 60 * 60 * 24));
    
    // Для примера считаем что подписка на 30 дней
    const subscriptionDays = 30 - diffDays;
    
    if (subscriptionDays > 0) {
        updateSubscriptionDisplay(subscriptionDays);
    } else {
        updateSubscriptionDisplay(0, true);
    }
}

// Обновление отображения дней подписки
function updateSubscriptionDisplay(days, expired = false) {
    const element = document.getElementById('subscriptionDays');
    if (!element) return;
    
    if (expired) {
        element.textContent = 'Истекла';
        element.style.background = 'linear-gradient(135deg, #ff0000, #ff6b00)';
    } else {
        element.textContent = days + ' дн.';
        element.style.background = 'linear-gradient(135deg, #ffd700, #ff8c00)';
    }
}

// Закрытие модальных окон при клике вне их
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    
    if (event.target === loginModal) {
        closeLoginModal();
    }
    if (event.target === registerModal) {
        closeRegisterModal();
    }
}

// Проверка авторизации при загрузке
window.addEventListener('load', () => {
    const user = localStorage.getItem('carrotvisuals_user');
    if (user) {
        console.log('Пользователь авторизован: ' + user);
        updateAuthUI();
    }
});
