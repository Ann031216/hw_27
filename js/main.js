'use strict';

/*---Варіанти створення ф-цій---

Function Declaration

let userName = 'Ivan'

function showMessage() {
let message = 'Hello, ' +userName;
alert(message);
}

showMessage();

function sum(a, b) {
  return a + b;
}

let result = sum(1, 2);
alert( result );

Function Expression

const sayHello = function(name) {
  return `Hello, ${name}!`;
};


Arrow Function

const sayHello = (name) =>  `Hello, ${name}!`;

Anonymous Function

setTimeout(function() {
  console.log("Hello!");
}, 1000);


Immediately Invoked Function Expression

(function(name) {
  console.log(`Hello, ${name}!`);
})("Ann");

*/
document.addEventListener("click", (event) => {
  if (event.target.tagName === "BUTTON") {
    const id = event.target.getAttribute("data-run");


// === 1. Кількість аргументів ===
    function countArgs(...args) {
        console.log("Передані аргументи:", args);       
        return args.length;
    }
    if (id === "t1") {
      const input = document.getElementById("t1-input").value;
      const values = input.split(",").map(v => v.trim()).filter(v => v !== "");
      const result = document.getElementById("t1").querySelector(".result");
      result.textContent = `Кількість аргументів: ${countArgs(...values)}`;
    }

    // === 2. Порівняння двох чисел ===
    function compareNumbers(a, b) {
      if (a < b) return -1;
      if (a > b) return 1;
      return 0;
    }
    if (id === "t2") {
       const a = Number(document.getElementById("t2-a").value.replace(",", "."));
    const b = Number(document.getElementById("t2-b").value.replace(",", "."));
      const result = document.getElementById("t2").querySelector(".result");
      result.textContent = `Результат: ${compareNumbers(a, b)}`;
    }

    // === 3. Факторіал ===
    function factorial(n) {
      if (n < 0) return "Факторіал не існує для від’ємних чисел";
      if (n === 0 || n === 1) return 1;
      return n * factorial(n - 1);
    }     
    if (id === "t3") {
      const n = Number(document.getElementById("t3-n").value);
      const result = document.getElementById("t3").querySelector(".result");
      result.textContent = `Факторіал: ${factorial(n)}`;
    }

    // === 4. З трьох цифр у число ===
    function makeNumber(a, b, c) {
      return Number(`${a}${b}${c}`);
    }
    if (id === "t4") {
      const a = document.getElementById("t4-a").value;
      const b = document.getElementById("t4-b").value;
      const c = document.getElementById("t4-c").value;
      const result = document.getElementById("t4").querySelector(".result");
      result.textContent = `Число: ${makeNumber(a, b, c)}`;
    }

    // === 5. Площа ===
    function area(a, b) {
      if (b === undefined || b === null || b === "") {
        return a * a;
      }
      return a * b;
    }
    if (id === "t5") {
      const a = Number(document.getElementById("t5-a").value);
      const b = document.getElementById("t5-b").value;
      const result = document.getElementById("t5").querySelector(".result");
      result.textContent = `Площа: ${area(a, b === "" ? undefined : Number(b))}`;
    }
  }


  //===6. Досконале число ===

  function perfectNumber(num) {
    if (num <=0) return false;
    let sum = 0;
    for (let i = 1; i < num; i++) {
      if (num % i ===0) {
        sum +=i;
      }
    }
    return sum === num;
  }

  if (id === "t6") {
     const input = document.getElementById("t6-a").value;
     const num = Number(input);
     const resultDiv = document.getElementById("t6").querySelector(".result");
     
     if (isNaN(num) || num <= 0) {
        resultDiv.textContent = "Будь ласка, введіть додатнє число.";
        return;
    }

    if (perfectNumber(num)) {
        resultDiv.textContent = `${num} — досконале число!`;
    } else {
        resultDiv.textContent = `${num} — не є досконалим числом.`;
    }
}
});