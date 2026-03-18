# 🚀 ИНСТРУКЦИЯ ПО ЗАПУСКУ САЙТА НА GITHUB PAGES

## ❗ Почему сайт не работает?

Ты видишь ошибку "Здесь нет сайта GitHub Pages", потому что нужно **включить GitHub Pages в настройках**!

---

## 📋 ПОШАГОВАЯ ИНСТРУКЦИЯ:

### Шаг 1: Создай репозиторий на GitHub

1. Зайди на **https://github.com**
2. Войди в свой аккаунт
3. Нажми **"+"** (справа сверху) → **"New repository"**
4. Назови репозиторий: **CarrotVisuals-Website**
5. Сделай его **Public** (публичный)
6. Нажми **"Create repository"**

---

### Шаг 2: Загрузи файлы на GitHub

**Открой командную строку в папке сайта:**

```bash
cd "C:\Users\Пользователь\IdeaProjects\CarrotVisuals-Website"
```

**Выполни команды по очереди:**

```bash
# 1. Добавь remote (замени ТВОЙ_НИК на свой GitHub username)
git remote add origin https://github.com/ТВОЙ_НИК/CarrotVisuals-Website.git

# 2. Проверь что remote добавился
git remote -v

# 3. Отправь файлы на GitHub
git push -u origin main
```

**Если просит логин/пароль:**
- Введи свой GitHub email
- Введи пароль (или Personal Access Token)

---

### Шаг 3: Включи GitHub Pages

1. Зайди в свой репозиторий на GitHub
2. Нажми **"Settings"** (вверху)
3. В меню слева найди **"Pages"**
4. В разделе **"Build and deployment"**:
   - **Source:** Deploy from a branch
   - **Branch:** main → root
5. Нажми **"Save"**

---

### Шаг 4: Подожди 1-2 минуты

GitHub Pages нужно время чтобы обработать сайт!

---

### Шаг 5: Проверь сайт

Твой сайт будет доступен по адресу:

```
https://ТВОЙ_НИК.github.io/CarrotVisuals-Website/
```

**Или:**
```
https://ТВОЙ_НИК.github.io/CarrotVisuals-Website/index.html
```

---

## 🔧 ЧТО ДЕЛАТЬ ЕСЛИ...

### ❌ "Permission denied" или "Authentication failed"

**Решение:**
1. Зайди на https://github.com/settings/tokens
2. Создай новый токен (Classic)
3. Дай права: `repo`, `workflow`
4. Скопируй токен
5. При пуше используй токен вместо пароля

**Или используй SSH:**
```bash
git remote set-url origin git@github.com:ТВОЙ_НИК/CarrotVisuals-Website.git
```

---

### ❌ "Branch already exists"

**Решение:**
```bash
git branch -M main
git push -f -u origin main
```

---

### ❌ Сайт не обновляется

**Решение:**
1. Очисти кэш браузера (Ctrl+Shift+Delete)
2. Попробуй режим инкогнито
3. Подожди ещё 2-3 минуты

---

### ❌ 404 Error

**Причина:** Файл index.html не найден

**Решение:**
1. Проверь что index.html в корне репозитория
2. Проверь что файл называется именно `index.html` (не Index.html)
3. Сделай ещё один push

---

## ✅ ПРОВЕРКА

После настройки проверь:

1. ✅ Файл `index.html` загружен
2. ✅ В Settings → Pages выбрана ветка **main**
3. ✅ Прошло 2-5 минут
4. ✅ Ссылка открывается

---

## 📞 ЕСЛИ ВСЁ ЕЩЁ НЕ РАБОТАЕТ

**Пришли мне:**
1. Скриншот Settings → Pages
2. Ссылку на твой репозиторий
3. Текст ошибки (если есть)

Я помогу! 🥕

---

## 🎯 БЫСТРАЯ ПРОВЕРКА

Открой в браузере:
```
https://github.com/ТВОЙ_НИК/CarrotVisuals-Website/settings/pages
```

Там должно быть написано:
**"Your site is live at..."**

Если нет - подожди ещё пару минут!

---

*Удачи! 🚀🥕*
