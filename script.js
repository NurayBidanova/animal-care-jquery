// 1. Дата и время
function updateClock() {
    const clock = document.getElementById('clock');
    if (clock) {
        clock.innerHTML = new Date().toLocaleString();
    }
}
setInterval(updateClock, 1000);
updateClock();

// 2. Смена фона
function changeBackground() {
    document.body.style.backgroundColor = '#' + Math.floor(Math.random()*16777215).toString(16);
}

// 3. To-Do List
function addTask() {
    let input = document.getElementById("taskInput");
    if (!input || input.value.trim() === "") return;
    let ul = document.getElementById("taskList");
    let li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between";
    li.innerHTML = input.value + ' <button onclick="this.parentElement.remove()" class="btn btn-danger btn-sm">Delete</button>';
    ul.appendChild(li);
    input.value = "";
}

// 4. Сортировка чисел
function sortNumbers() {
    let input = document.getElementById("numInput");
    let result = document.getElementById("sortedResult");
    if (!input || !result) return;
    let arr = input.value.split(',').map(Number).sort((a, b) => a - b);
    result.innerHTML = "Результат: " + arr.join(', ');
}

// 5. Валидация формы
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    if (form) {
        form.addEventListener("submit", (e) => {
            let email = document.getElementById("email").value;
            if (!email.includes("@")) {
                alert("Ошибка: введите корректный email!");
                e.preventDefault();
            } else {
                alert("Форма успешно отправлена!");
            }
        });
    }
});

$(document).ready(function(){

    // Hide - прячет текст
    $("#hideBtn").click(function(){
        $("#demoText").hide();
    });

    // Show - показывает текст
    $("#showBtn").click(function(){
        $("#demoText").show();
    });

    // Toggle - переключает видимость
    $("#toggleBtn").click(function(){
        $("#demoText").toggle();
    });

});

    // Fade Out - картинка исчезает плавно
    $("#fadeOutBtn").click(function(){
        $("#demoImage").fadeOut();
    });

    // Fade In - картинка появляется плавно
    $("#fadeInBtn").click(function(){
        $("#demoImage").fadeIn();
    });

    // Fade Toggle - переключает видимость с плавным эффектом
    $("#fadeToggleBtn").click(function(){
        $("#demoImage").fadeToggle();
    });

        // Slide Down - показывает панель с плавным появлением сверху вниз
    $("#slideDownBtn").click(function(){
        $("#slidePanel").slideDown();
    });

    // Slide Up - прячет панель с плавным сворачиванием вверх
    $("#slideUpBtn").click(function(){
        $("#slidePanel").slideUp();
    });

    // Slide Toggle - переключает (показывает/прячет) с плавной анимацией
    $("#slideToggleBtn").click(function(){
        $("#slidePanel").slideToggle();
    });

        // Добавление нового пункта в список
    $("#addItemBtn").click(function(){
        let newItemText = $("#newItemInput").val(); // берём текст из поля ввода
        
        if(newItemText !== "") { // проверяем, что поле не пустое
            let newItem = '<li class="list-group-item d-flex justify-content-between align-items-center">' +
                          newItemText + 
                          '<button class="removeBtn btn btn-sm btn-danger">Remove</button></li>';
            
            $("#todoList").append(newItem); // добавляем в конец списка
            $("#newItemInput").val(""); // очищаем поле ввода
        } else {
            alert("Please enter a task!"); // предупреждение, если поле пустое
        }
    });

    // Удаление пункта из списка
    // Используем $(document).on, потому что новые элементы добавляются динамически
    $(document).on("click", ".removeBtn", function(){
        $(this).parent().remove(); // удаляем родительский элемент <li>
    });

        // Смена картинки
    $("#dogImageBtn").click(function(){
        $("#changeableImage").attr("src", "images/dog.jpg");
    });

    $("#catImageBtn").click(function(){
        $("#changeableImage").attr("src", "images/cat.jpg");
    });

    // Смена ссылки
    $("#link1Btn").click(function(){
        $("#changeableLink").attr("href", "https://www.akc.org/");
        $("#changeableLink").text("🐾 Read tips from AKC 🐾");
    });

    $("#link2Btn").click(function(){
        $("#changeableLink").attr("href", "https://www.aspca.org/pet-care");
        $("#changeableLink").text("🐾 Read tips from ASPCA 🐾");
    });

        // Анимация квадрата
    $("#animateBtn").click(function(){
        $("#animatedBox").animate({
            left: '300px'      // двигаемся вправо
        }, 500)               // за 500 миллисекунд

        .animate({
            top: '250px'       // потом двигаемся вниз
        }, 500)

        .animate({
            width: '50px',     // уменьшаем ширину
            height: '50px'     // уменьшаем высоту
        }, 500)

        .animate({
            left: '20px',      // возвращаемся влево
            top: '20px',       // возвращаемся вверх
            width: '100px',    // обратно ширина 100px
            height: '100px'    // обратно высота 100px
        }, 500);
    });

    // Сброс позиции квадрата (если анимация прервалась)
    $("#resetAnimateBtn").click(function(){
        $("#animatedBox").stop();           // останавливаем текущую анимацию
        $("#animatedBox").css({
            left: '20px',
            top: '20px',
            width: '100px',
            height: '100px'
        });
    });

        // Accordion Menu
    $(".card-header").click(function(){
        // Находим ответ внутри текущего card и переключаем его
        $(this).next(".answer").slideToggle();
        
        // (Опционально) закрыть другие открытые секции
        // Раскомментируй строку ниже, если хочешь, чтобы открывалась только одна секция за раз
        // $(this).parent().siblings().find(".answer").slideUp();
    });