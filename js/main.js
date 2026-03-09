//находим все кнопки и контент-картинки, которые будут менятся
const chooseColor = document.querySelectorAll('.choose-color__btn');
const contentItem = document.querySelectorAll('.content-item');

//перебираем их для того, чтобы можно было навесить на каждую кнопку событие клика и выбрать функцию, которая будет при клике выполнятся
chooseColor.forEach(function(element) {
    element.addEventListener('click', open)
})

//выполняемая при клике по елементу функция
function open(event) {

    //находим елемент на котором произошло событие клика
    const target = event.currentTarget;

    //вычитываем дата-атрибуты из елемента на котором произошло событие клика
    const button = target.dataset.button;
    //находим все елементы с классом, что соответсвует цвету нажатого ранее елемента
    const contentActive = document.querySelectorAll(`.${button}`);

    //перебираем все кнопки для того, чтобы можно было выполнить действие - удаления класса "активности"
    chooseColor.forEach(function(item) {
        item.classList.remove('choose-color__btn-active')
    })

    //елементу на котором отработало событие клика - присваиваем класс "активности"
    target.classList.add('choose-color__btn-active')

    //перебираем все контент-картинки для того, чтобы можно было выполнить действие - удаления класса "активности"
    contentItem.forEach(function(item) {
        item.classList.remove('content-item-active')
    })
    //перебираем все контент-картинки для того, чтобы можно было выполнить действие - присваиваем класс "активности"
    contentActive.forEach(function(item) {
        item.classList.add('content-item-active')
    })
}