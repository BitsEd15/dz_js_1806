// ### 4. Звёздная лестница 🌟

// Вывести треугольник из звёздочек с помощью вложенных циклов:
// for (let i = 1; i <= 5; i++) {
//     let row = '';
//     for (let j = 0; j < i; j++) {
//         row = row + '*';
//     }
//     console.log(row);
// }


// ### 5. Игра “Угадай число”

// Компьютер загадывает число от 1 до 10 (Math.Random()), пользователь вводит попытки до тех пор, пока не угадает (использовать while и `break`).

// function getRandom(min, max) {
//     return Math.floor(Math.random() * (max - min + 1)) + min;
// }
// let min = 1;
// let max = 10;
// let number = getRandom(min, max)

// while (true) {
//     let answer = +prompt()
//     if (answer === number) {
//         console.log("true");
//         break
//     }
//     else {
//         console.log('false')
//     }
// }

//ДЗ  

// ## 1. Определение сезона по номеру месяца
// let month = +prompt()
// switch (month){
//     case 1:
//     case 2:
//     case 12:
//         console.log("Зима");
//         break;
//     case 3:
//     case 4:
//     case 5:
//         console.log("Весна");
//         break;
//     case 6:
//     case 7:
//     case 8:
//         console.log("Лето");
//         break
//     case 9:
//     case 10:
//     case 11:
//         console.log("Осень");
//         break

// }

// ## 2. Определение дня недели

// Попроси пользователя ввести число от 1 до 7. Выведи название дня недели.Если введено невалидное число — сообщение об ошибке.

// while (true) {
//     let weekNumber = +prompt("ввести число от 1 до 7");
//     if (weekNumber >= 1 && weekNumber <= 7) {
//         switch (weekNumber) {
//             case 1:
//                 console.log("ПН");
//                 break;
//             case 2:
//                 console.log("ВТ");
//                 break;
//             case 3:
//                 console.log("СР");
//                 break;
//             case 4:
//                 console.log("ЧТ");
//                 break;
//             case 5:
//                 console.log("ПТ");
//                 break;
//             case 6:
//                 console.log("СБ");
//                 break;
//             case 7:
//                 console.log("ВС");
//                 break;
//         }
//         break;
//     }
//     else {
//         console.log('Нужно ввести число от 1 до 7')
//     }
// }


// ## 3. Проверка треугольника

// Пользователь вводит три стороны: a, b, c.

// Если сумма любых двух сторон больше третьей — треугольник существует.

// Выведи:

// > “Треугольник существует”
// > 

// Иначе:

// > “Треугольник не существует”
// > 

// let a = +prompt('Введи длину стороны треуголника a ')
// let b = +prompt('Введи длину стороны треуголника b')
// let c = +prompt('Введи длину стороны треуголника c')
// if ((a+b>c) && (a+c>b) && (c+b>a)){
//     console.log("Треугольник существует")
// }
// else{
//     console.log("Треугольник не существует")
// }

// ## 4**. Проверка чётности и делимости**
// Пусть пользователь вводит число.
// Определи:
// - Чётное ли оно
// - Делится ли на 3
// - Делится ли на 5
// Выведи все подходящие варианты.
// let x = +prompt("Введите целое число")
// if (x % 2 === 0) {
//     console.log('Четное')
// }
// else {
//     console.log('Нечетное')
// }
// if (x % 3 === 0) {
//     console.log('Делится на 3')
// }
// else {
//     console.log('Не делится на 3')
// }
// if (x % 5 === 0) {
//     console.log('Делится на 5')
// }
// else {
//     console.log('Не делится на 5')
// }



// ### 5. Все степени числа

// Посчитай и выведи сумму всех чётных чисел от 1 до 100

// Пользователь вводит число x и n.

// Выведи все степени числа x от 1 до n.
// let sum = 0 
// for(let i = 2; i <= 100; i += 2){
//     sum += i
// }
// console.log(sum)

// let x = +prompt('число x')
// let n = +prompt('число n')
// for(let i = 1; i<=n;i++){
//     let row 
//     row =x**i
//     console.log(row)
// }

// ### 6. Таблица умножения (вся)

// С помощью вложенных циклов выведи таблицу умножения от 1 до 10.

for (let i = 1; i <= 10; i++) {
    for (let j = 1; j <= 10; j++) {
        let z = i * j
        console.log(`${i} * ${j} = ${z}`)
    }
}