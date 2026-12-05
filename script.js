// script.js
document.addEventListener('DOMContentLoaded', function() {
    const formTitle = document.getElementById('form-title');
    const submitBtn = document.getElementById('submit-btn');
    const switchText = document.getElementById('switch-text');
    const switchLink = document.getElementById('switch-link');
    const authForm = document.getElementById('auth-form');
    
    let isLogin = false;

    // Переключение между входом и регистрацией
    switchLink.addEventListener('click', function(e) {
        e.preventDefault();
        isLogin = !isLogin;
        
        if (isLogin) {
            formTitle.textContent = 'Вход';
            submitBtn.textContent = 'Войти';
            switchText.textContent = 'Нет аккаунта?';
            switchLink.textContent = 'Зарегистрироваться';
        } else {
            formTitle.textContent = 'Регистрация';
            submitBtn.textContent = 'Зарегистрироваться';
            switchText.textContent = 'Уже есть аккаунт?';
            switchLink.textContent = 'Войти';
        }
    });

    // Обработка отправки формы
    authForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        if (!username || !email || !password) {
            alert('Пожалуйста, заполните все поля.');
            return;
        }
        
        if (isLogin) {
            alert(`Добро пожаловать, ${username}! (Это демо-версия, реальная аутентификация не выполняется)`);
        } else {
            alert(`Аккаунт для ${username} успешно создан! (Это демо-версия)`);
        }
        
        // Перенаправление на страницу загрузки после успешной "регистрации"
        window.location.href = 'download.html';
    });
});