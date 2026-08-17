// Данные о скандинавских мирах
const realmData = {
    midgard: {
        title: "Мидгард",
        desc: "Царство людей, покрытое вечной заснеженной зимой Фимбулвинтер. Здесь начинается путь Кратоса и Атрея."
    },
    alfheim: {
        title: "Альвхейм",
        desc: "Родина светлых и темных эльфов, сражающихся за контроль над Светлым Источником."
    },
    muspelheim: {
        title: "Муспельхейм",
        desc: "Огненный мир, наполненный лавой, огненными великанами и суровыми боевыми испытаниями."
    },
    helheim: {
        title: "Хельхейм",
        desc: "Ледяное царство мертвых, где царит невыносимый холод и иллюзии прошлого."
    }
};

// Функция переключения миров
function showRealm(key, element) {
    // Убираем активный класс у всех кнопок
    document.querySelectorAll('.realm-btn').forEach(btn => btn.classList.remove('active'));

    // Добавляем активный класс нажатой кнопке
    element.classList.add('active');

    const display = document.getElementById('realm-display');

    // Плавное исчезновение
    display.style.opacity = '0';

    // Подмена текста и появление
    setTimeout(() => {
        document.getElementById('realm-title').innerText = realmData[key].title;
        document.getElementById('realm-desc').innerText = realmData[key].desc;
        display.style.opacity = '1';
    }, 200);
}// Данные о скандинавских мирах
const realmData = {
    midgard: {
        title: "Мидгард",
        desc: "Царство людей, покрытое вечной заснеженной зимой Фимбулвинтер. Здесь начинается путь Кратоса и Атрея."
    },
    alfheim: {
        title: "Альвхейм",
        desc: "Родина светлых и темных эльфов, сражающихся за контроль над Светлым Источником."
    },
    muspelheim: {
        title: "Муспельхейм",
        desc: "Огненный мир, наполненный лавой, огненными великанами и суровыми боевыми испытаниями."
    },
    helheim: {
        title: "Хельхейм",
        desc: "Ледяное царство мертвых, где царит невыносимый холод и иллюзии прошлого."
    }
};

// Функция переключения миров
function showRealm(key, element) {
    // Убираем активный класс у всех кнопок
    document.querySelectorAll('.realm-btn').forEach(btn => btn.classList.remove('active'));

    // Добавляем активный класс нажатой кнопке
    element.classList.add('active');

    const display = document.getElementById('realm-display');

    // Плавное исчезновение
    display.style.opacity = '0';

    // Подмена текста и появление
    setTimeout(() => {
        document.getElementById('realm-title').innerText = realmData[key].title;
        document.getElementById('realm-desc').innerText = realmData[key].desc;
        display.style.opacity = '1';
    }, 200);
}