document.addEventListener('DOMContentLoaded', () => {
    // 1. Мобильное меню (гамбургер)
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('.nav');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (nav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 2. Установка минимальной даты заезда на сегодня
    const checkInInput = document.getElementById('checkIn');
    const checkOutInput = document.getElementById('checkOut');

    if (checkInInput && checkOutInput) {
        const today = new Date().toISOString().split('T')[0];
        checkInInput.value = today;
        checkInInput.min = today;

        // Дата выезда на следующий день по умолчанию
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        checkOutInput.value = tomorrow.toISOString().split('T')[0];
        checkOutInput.min = tomorrow.toISOString().split('T')[0];

        // Обновление мин. даты выезда при изменении даты заезда
        checkInInput.addEventListener('change', (e) => {
            const selectedDate = new Date(e.target.value);
            selectedDate.setDate(selectedDate.getDate() + 1);
            checkOutInput.min = selectedDate.toISOString().split('T')[0];
            
            if (new Date(checkOutInput.value) <= new Date(e.target.value)) {
                checkOutInput.value = selectedDate.toISOString().split('T')[0];
            }
        });
    }

    // 3. Обработка отправки формы бронирования
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const checkIn = document.getElementById('checkIn').value;
            const checkOut = document.getElementById('checkOut').value;
            const guests = document.getElementById('guests').value;

            // Простое демо-уведомление (в реальном проекте здесь отправка на сервер)
            alert(Спасибо! Запрос на бронирование принят.\nДата заезда: ${checkIn}\nДата выезда: ${checkOut}\nГостей: ${guests});
            bookingForm.reset();
        });
    }
});