document.addEventListener("DOMContentLoaded", () => {

    // =====================================================================
    // ЗАДАНИЕ 5: Изменение CSS-стилей двух элементов средствами JavaScript
    // =====================================================================

    // 1. Клик по логотипу (в шапке) меняет градиент фона Hero-секции и увеличивает/поворачивает логотип
    const logoBtn = document.getElementById("logoBtn");
    const heroSection = document.getElementById("heroSection");
    let themeChanged = false;

    logoBtn.addEventListener("click", () => {
        if (!themeChanged) {
            heroSection.style.background = "linear-gradient(135deg, #1b4332 0%, #2a9d8f 100%)";
            logoBtn.style.transform = "scale(1.3) rotate(10deg)";
            themeChanged = true;
        } else {
            heroSection.style.background = "linear-gradient(135deg, #6b73ff 0%, #4ea8de 100%)";
            logoBtn.style.transform = "scale(1) rotate(0deg)";
            themeChanged = false;
        }
    });

    // 2. Клик по заголовку "Что Вам необходимо?" меняет его цвет и скрывает/показывает сетку преимуществ
    const featuresTitle = document.getElementById("featuresTitle");
    const featuresGrid = document.getElementById("featuresGrid");
    let gridHidden = false;

    featuresTitle.addEventListener("click", () => {
        if (!gridHidden) {
            featuresGrid.style.display = "none";
            featuresTitle.style.color = "#e63946";
            gridHidden = true;
        } else {
            featuresGrid.style.display = "flex";
            featuresTitle.style.color = "#333";
            gridHidden = false;
        }
    });


    // =====================================================================
    // ЗАДАНИЯ 2, 3, 4: Валидация второй формы на чистом JS и вывод данных
    // =====================================================================

    const clubForm = document.getElementById("clubForm");
    const resultBox = document.getElementById("clubResult");

    clubForm.addEventListener("submit", function(event) {
        // Отменяем стандартную отправку формы
        event.preventDefault();

        // Очищаем прошлые ошибки
        clearErrors();

        // Считываем значения полей
        const nameVal = document.getElementById("clubName").value.trim();
        const emailVal = document.getElementById("clubEmail").value.trim();
        const ageVal = document.getElementById("clubAge").value.trim();
        const passVal = document.getElementById("clubPassword").value;
        const agreeVal = document.getElementById("clubAgree").checked;

        let isValid = true;

        // 1. Проверка имени (минимум 3 символа)
        if (nameVal.length < 3) {
            showError("clubName", "Введите имя и фамилию (не менее 3 символов).");
            isValid = false;
        }

        // 2. Проверка E-mail по регулярному выражению
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailVal)) {
            showError("clubEmail", "Введите корректный E-mail (например, name@domain.ru).");
            isValid = false;
        }

        // 3. Проверка возраста (целое число от 18 до 99)
        const ageNum = Number(ageVal);
        if (!ageVal || !Number.isInteger(ageNum) || ageNum < 18 || ageNum > 99) {
            showError("clubAge", "Возраст должен быть целым числом от 18 до 99.");
            isValid = false;
        }

        // 4. Проверка пароля (минимум 6 символов и хотя бы одна цифра)
        const hasDigit = /\d/.test(passVal);
        if (passVal.length < 6 || !hasDigit) {
            showError("clubPassword", "Пароль должен содержать минимум 6 символов и хотя бы одну цифру.");
            isValid = false;
        }

        // 5. Проверка чекбокса согласия
        if (!agreeVal) {
            showError("clubAgree", "Необходимо согласиться на обработку данных.");
            isValid = false;
        }

        // Если все проверки пройдены
        if (isValid) {
            const message = 
                `Данные подписки успешно отправлены!\n\n` +
                `Имя: ${nameVal}\n` +
                `E-mail: ${emailVal}\n` +
                `Возраст: ${ageNum}\n` +
                `Пароль: ${"*".repeat(passVal.length)} (скрыт)\n` +
                `Согласие: Да`;

            // Вывод через alert (Задание 4)
            alert(message);

            // Вывод на страницу под формой (Задание 4)
            resultBox.style.display = "block";
            resultBox.innerHTML = `
                <strong>Заявка принята!</strong><br>
                <b>Имя:</b> ${nameVal}<br>
                <b>E-mail:</b> ${emailVal}<br>
                <b>Возраст:</b> ${ageNum}<br>
                <b>Согласие на рассылку:</b> Подтверждено
            `;

            // Сброс формы
            clubForm.reset();
        }
    });

    // Вспомогательная функция показа ошибки у поля
    function showError(fieldId, errorText) {
        const field = document.getElementById(fieldId);
        const errorSpan = document.getElementById("err-" + fieldId);
        if (field && errorSpan) {
            field.classList.add("input-error");
            errorSpan.textContent = errorText;
        }
    }

    // Вспомогательная функция очистки всех ошибок
    function clearErrors() {
        const errorSpans = document.querySelectorAll(".error-msg");
        errorSpans.forEach(span => span.textContent = "");

        const inputs = clubForm.querySelectorAll("input");
        inputs.forEach(input => input.classList.remove("input-error"));

        resultBox.style.display = "none";
    }
});