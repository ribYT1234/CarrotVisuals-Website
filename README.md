# 🥕 CarrotVisuals - Официальный Сайт

Полноценный публичный сайт для мода CarrotVisuals!

## 📁 Структура

```
CarrotVisuals-Website/
├── index.html          # Главная страница
├── css/
│   └── style.css       # Все стили
├── js/
│   └── main.js         # JavaScript
├── images/
│   ├── favicon.png     # Иконка сайта
│   ├── og-image.png    # Картинка для соцсетей
│   └── screenshot.png  # Скриншот GUI
└── README.md           # Этот файл
```

## 🚀 Как выложить сайт в интернет

### **Способ 1: GitHub Pages (БЕСПЛАТНО, рекомендуется)**

1. **Создай репозиторий на GitHub:**
   - Зайди на github.com
   - Нажми "+" → "New repository"
   - Назови: `CarrotVisuals-Website`
   - Сделай Public

2. **Загрузи файлы:**
   ```bash
   cd C:\Users\Пользователь\IdeaProjects\CarrotVisuals-Website
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/ТВОЙ_НИК/CarrotVisuals-Website.git
   git push -u origin main
   ```

3. **Включи GitHub Pages:**
   - Зайди в Settings репозитория
   - Найди раздел "Pages"
   - В "Source" выбери "main" → "root"
   - Нажми "Save"

4. **Готово!**
   - Твой сайт будет доступен по адресу:
   ```
   https://ТВОЙ_НИК.github.io/CarrotVisuals-Website/
   ```

### **Способ 2: Netlify (БЕСПЛАТНО)**

1. **Зарегистрируйся на Netlify:**
   - Зайди на netlify.com
   - Войди через GitHub

2. **Перетащи папку:**
   - В личном кабинете нажми "Add new site"
   - Выбери "Deploy manually"
   - Перетащи папку `CarrotVisuals-Website` в окно браузера

3. **Готово!**
   - Сайт автоматически опубликуется
   - Можно привязать свой домен

### **Способ 3: Vercel (БЕСПЛАТНО)**

1. **Зарегистрируйся на Vercel:**
   - Зайди на vercel.com
   - Войди через GitHub

2. **Импортируй репозиторий:**
   - Нажми "Add New Project"
   - Выбери репозиторий с сайтом
   - Нажми "Deploy"

3. **Готово!**
   - Сайт будет доступен на `*.vercel.app`

### **Способ 4: Платный хостинг**

**Популярные хостинги:**
- Beget (от 150₽/мес)
- Reg.ru (от 199₽/мес)
- Timeweb (от 175₽/мес)

**Инструкция:**
1. Купи хостинг и домен
2. Зайди в панель управления
3. Загрузи файлы через FTP или файловый менеджер
4. Сайт доступен по твоему домену!

## 🎨 Настройка сайта

### 1. Замени скриншоты:

Положи свои изображения в папку `images/`:
- `screenshot.png` - скриншот GUI (800x600)
- `favicon.png` - иконка сайта (32x32)
- `og-image.png` - картинка для соцсетей (1200x630)

### 2. Измени ссылки:

В `index.html` найди и замени:
- `https://discord.gg/carrotvisuals` - твой Discord
- `https://github.com/carrotvisuals` - твой GitHub
- `support@carrotvisuals.dev` - твой email

### 3. Настрой скачивание:

В функции `downloadLauncher()` и `downloadJar()` в `js/main.js`:
```javascript
window.location.href = '/downloads/CarrotVisuals_Launcher.exe';
```

### 4. Добавь аналитику:

В `index.html` перед `</head>` добавь:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 📱 Мобильная версия

Сайт полностью адаптивен и работает на:
- 📱 Телефонах
- 📲 Планшетах
- 💻 Десктопах

## 🎯 SEO Оптимизация

Сайт уже оптимизирован для поисковиков:
- ✅ Meta теги
- ✅ Open Graph для соцсетей
- ✅ Семантическая разметка
- ✅ Быстрая загрузка

## 🔧 Дополнительные возможности

### PWA (Progressive Web App)

Для создания PWA создай файл `sw.js`:

```javascript
const CACHE_NAME = 'carrotvisuals-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/css/style.css',
  '/js/main.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
```

### Форма обратной связи

Добавь в `index.html`:

```html
<section id="contact-form">
  <form onsubmit="submitForm('contact-form'); return false;">
    <input type="text" name="name" placeholder="Ваше имя" required>
    <input type="email" name="email" placeholder="Email" required>
    <textarea name="message" placeholder="Сообщение" required></textarea>
    <button type="submit" class="btn btn-primary">Отправить</button>
  </form>
</section>
```

## 📊 Статистика

Для отслеживания скачиваний создай `stats.php`:

```php
<?php
$file = 'downloads/CarrotVisuals_Launcher.exe';
if (file_exists($file)) {
    $count = (int)file_get_contents('downloads.count');
    file_put_contents('downloads.count', $count + 1);
    header('Content-Description: File Transfer');
    header('Content-Type: application/octet-stream');
    header('Content-Disposition: attachment; filename="'.basename($file).'"');
    readfile($file);
    exit;
}
?>
```

## 🎨 Кастомизация

### Изменить цвета:

В `css/style.css` найди `:root`:
```css
:root {
    --primary-color: #ff8c00;  /* Основной цвет */
    --secondary-color: #ffa500; /* Вторичный цвет */
    --accent-color: #ff6b00;    /* Акцентный цвет */
}
```

### Изменить шрифт:

В `index.html` замени ссылку на Google Fonts:
```html
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;900&display=swap" rel="stylesheet">
```

## ✅ Чеклист перед публикацией

- [ ] Заменил все ссылки на свои
- [ ] Добавил скриншоты
- [ ] Проверил мобильную версию
- [ ] Настроил скачивание
- [ ] Добавил аналитику
- [ ] Протестировал все кнопки
- [ ] Проверил скорость загрузки

## 🌐 Домен

**Бесплатные домены:**
- `ТВОЙ_НИК.github.io` (GitHub Pages)
- `ТВОЙ_САЙТ.netlify.app` (Netlify)
- `ТВОЙ_САЙТ.vercel.app` (Vercel)

**Платные домены:**
- `.ru` - от 199₽/год
- `.com` - от 999₽/год
- `.dev` - от 1500₽/год

## 📞 Поддержка

Если возникли вопросы:
- Discord: discord.gg/carrotvisuals
- Email: support@carrotvisuals.dev
- GitHub: github.com/carrotvisuals

---

**Удачи с запуском сайта!** 🚀🥕

*Made with ❤ by CarrotVisuals Team*
