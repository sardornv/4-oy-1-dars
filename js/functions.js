// Bir parametr qabul qiladigan funksiya yozing.Ushbu parametr inson yoshi bo'lsin.Funksiya console.log orqali sizning yoshingiz deb chiqarsin


// DECLARATION

export function showAge (age){
    return (`Sizning yoshingiz ${age}`);
}


// EXPRESSION 

// export const  showAge = function  (age){
//     console.log(`Sizning yoshingiz ${age}`);
// }

// showAge(20)
 
// ARROW

// const  showAge = (age) => {
//     console.log(`Sizning yoshingiz ${age}`);
// }

// showAge(20)



// // Ikkita parametr qabul qiladigan funksiya yozing.U sonlarni yig'indisini chiqarsin

// DECLARATION 
export function addNumber (a, b){
    return a + b;
}


// EXPRESSION 

// const addNumber = function (a, b){
//     console.log(a + b);
// }

// addNumber(3, 7)

// ARROW 

// const addNumber = (a, b) => {
//     console.log(a + b); 
// }

// addNumber(3, 7)



// // Ism parametr qabul qilib "Salom (ism) deb chiqaradigan funksiya yozing"

export function showName (name){
   return (`Salom ${name}`);
}


// EXPRESSION 

// const showName = function (name){
//     console.log(`Salom ${name}`);
// }

// showName("Sardor")

// ARROW 

// const showName = (name) => {
//     console.log(`Salom ${name}`);
// }

// showName("Sardor")



// // Ism va familiya qabul qiladigan parametr. Ism Familiya chiqaradigan funksiya yozing

// DECLARATION 
export function fullName (name, surname){
    return (`${name}, ${surname}`);
}


// EXPRESSION 

//  const fullName = function (name, surname){
//     console.log(name,surname);
// }

// fullName("Sardor", "Nurillayev");

// ARROW 

// const fullName = (name, surname) => {
//     console.log(name,surname);
// }

// fullName("Sardor", "Nurillayev");



// // Uzunlik va eni parametr sifatida beriladi.To'rtburrchakni perimetrini chiqaradigan funksiya yozing

// DECLARATION

export function rectangulPerimetr(length, width){
    return (2 * (length + width));
}


// EXPRESION 

// const rectangulPerimetr =  function (length, width){
//     console.log(2 * (length + width));
// }

// rectangulPerimetr(5, 3)

// ARROW 

// const rectangulPerimetr = (length, width) => {
//     console.log(2 * (length + width));
// }

// rectangulPerimetr(5, 3)



// // Uchta tomon parametr sifatida beriladi.Har bir tomon qiymatini alohida konsolga chiqaring

// DECLARATION

export function triangle (a, b, c){
    return (`Tomon: ${a} Tomon: ${b} Tomon: ${c}`);
}

triangle(3, 4, 5)

// EXPRESSION 

// const triangle = function (a, b, c){
//     console.log(`Tomon: ${a}`);
//     console.log(`Tomon: ${b}`);
//     console.log(`Tomon: ${c}`);
// }

// triangle(3, 4, 5)

// ARROW 

// const triangle = (a, b, c) => {
//     console.log(`Tomon: ${a}`);
//     console.log(`Tomon: ${b}`);
//     console.log(`Tomon: ${c}`);
// }

// triangle(3, 4, 5)



// // Bitta son parametr beriladi.Uni kvadratini chiqaradigan funksiya yozing

// DECLARATION

export function squareNumber(number){
    return(Math.pow(number, 2));
}


// EXPRESSION 

// const squareNumber = function (number){
//     console.log(Math.pow(number, 2));
// }

// squareNumber(5)

// ARROW

// const squareNumber = (number) => {
//     console.log(Math.pow(number, 2));
// }

// squareNumber(5)



// // Hayvon va yoshi parametr sifatida beriladi.Uni "Bu (hayvon) (yosh) yoshda deb funksiya yozing"

// DECLARATION

export function animalInfo (animal, age){
    return(`Bu ${animal} ${age} yoshda`);
}


// EXPRESSION

// const animalInfo = function (animal, age){
//     console.log(`Bu ${animal} ${age} yoshda`);
// }

// animalInfo("Mushuk", 3 )

// ARROW 

// const animalInfo = (animal, age) => {
//     console.log(`Bu ${animal} ${age} yoshda`);
// }

// animalInfo("Mushuk", 3 )



// // 3 hil funksiya yozish (DECLARATION, EXPRESSION, ARROW), har birida Salom dunyo deb chiqaring

// DECLARATION

export function sayHello (word){
    return (word);
}


// // EXPRESSION

// const sayHello1 = function (word){
//     console.log(word);
// }

// sayHello1("Salom Dunyo")

// // ARROW 

// const sayHello2 = (word) => {
//     console.log(word);
// }

// sayHello2("Salom Dunyo")



// // Funksiya 5 ta ism parametr qabul qiladi va har bir ismdan console.log qiladi

// DECLARATION

export function names ( name1, name2, name3, name4, name5 ){
    return(name1 , name2 , name3 , name4 , name5);
}


// EXPRESSION

// const names = function ( name1, name2, name3, name4, name5 ){
//     console.log(name1);
//     console.log(name2);
//     console.log(name3);
//     console.log(name4);
//     console.log(name5);
// }

// names("Sardor", "Asad", "Firdavs", "Alisher", "Ozodbek")

// ARROW

// const names = function ( name1, name2, name3, name4, name5 ){
//     console.log(name1);
//     console.log(name2);
//     console.log(name3);
//     console.log(name4);
//     console.log(name5);
// }

// names("Sardor", "Asad", "Firdavs", "Alisher", "Ozodbek")

