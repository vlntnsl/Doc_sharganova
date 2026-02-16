document.addEventListener('DOMContentLoaded', function() {
    // Модалка дипломов
    const diplomModal = document.getElementById('diplomModal');
    const diplomModalImg = document.getElementById('modalImg');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const diplomCloseBtn = document.querySelector('#diplomModal .close');

    galleryItems.forEach(item => {
        item.onclick = function() {
            diplomModal.style.display = 'block';
            const img = this.querySelector('img');
            diplomModalImg.src = img.src;
        }
    });

    diplomCloseBtn.onclick = function() {
        diplomModal.style.display = 'none';
    }

    // Модалка ПРАЙСА
    const priceModal = document.getElementById('priceModal');
    const priceModalImg = document.getElementById('priceModalImg');
    const priceItems = document.querySelectorAll('.price-item');
    const priceCloseBtn = document.querySelector('#priceModal .close');

    priceItems.forEach(item => {
        item.onclick = function() {
            priceModal.style.display = 'block';
            const img = this.querySelector('img');
            priceModalImg.src = img.src;
        }
    });

    priceCloseBtn.onclick = function() {
        priceModal.style.display = 'none';
    }

    // Закрытие по клику вне картинки
    window.onclick = function(event) {
        if (event.target == diplomModal) diplomModal.style.display = 'none';
        if (event.target == priceModal) priceModal.style.display = 'none';
    }

    // Закрытие по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            diplomModal.style.display = 'none';
            priceModal.style.display = 'none';
        }
    });
});
// Яндекс.Карта (после модалок)
ymaps.ready(init);
function init() {
    var myMap = new ymaps.Map("map", {
        center: [55.771638, 37.525606],
        zoom: 16
    });

    var myPlacemark = new ymaps.Placemark([55.771638, 37.525606], {
        hintContent: 'Косметолог Ангелина 💙',
        balloonContent: 'Кабинет косметолога<br>Запись через TG/Instagram'
    }, {
        preset: 'islands#icon',
        iconColor: '#d63384'
    });

    myMap.geoObjects.add(myPlacemark);
}