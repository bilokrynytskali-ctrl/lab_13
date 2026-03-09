let x = 1;
let y = 2;

let res1 = x + "" + y;
console.log(res1);
console.log(typeof res1);

let res2 = (x < y) + "" + y;
console.log(res2);
console.log(typeof res2);

let res3 = x < y;
console.log(res3);
console.log(typeof res3);

let res4 = x - "a" + y;
console.log(res4);
console.log(typeof res4);


function task2() {
  let num = Number(prompt("Введіть число:"));

  if (isNaN(num)) {
    alert("Введено некоректне значення");
    return;
  }

  if (num > 0 && num % 2 === 0) {
    alert("Число " + num + " є парним додатним");
  } else {
    alert("Число " + num + " не є парним додатним");
  }

  if (num % 7 === 0) {
    alert("Число " + num + " кратне 7");
  } else {
    alert("Число " + num + " не кратне 7");
  }
}


function task3() {
  let age = Number(prompt("Скільки вам років?"));

  if (age >= 18) {
    alert("Ви досягли повнолітнього віку");
  } else {
    alert("Ви ще надто молоді");
  }
}


function task4() {
  let a = Number(prompt("Введіть сторону a:"));
  let b = Number(prompt("Введіть сторону b:"));
  let c = Number(prompt("Введіть сторону c:"));

  if (isNaN(a) || isNaN(b) || isNaN(c) || a <= 0 || b <= 0 || c <= 0 || a + b <= c || a + c <= b || b + c <= a) {
    alert("Incorrect data");
    return;
  }

  let s = (a + b + c) / 2;
  let area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
  alert("Площа трикутника: " + area.toFixed(3));

  let sides = [a, b, c].sort(function(p, q) { return p - q; });

  if (Math.abs(sides[0] * sides[0] + sides[1] * sides[1] - sides[2] * sides[2]) < 0.0001) {
    alert("Трикутник є прямокутним");
  } else {
    alert("Трикутник не є прямокутним");
  }
}


let hour = new Date().getHours();

if (hour >= 23 || hour < 5) {
  console.log("Доброї ночі");
} else if (hour >= 5 && hour < 11) {
  console.log("Доброго ранку");
} else if (hour >= 11 && hour < 17) {
  console.log("Доброго дня");
} else {
  console.log("Доброго вечора");
}

switch (true) {
  case (hour >= 23 || hour < 5):
    console.log("Доброї ночі");
    break;
  case (hour >= 5 && hour < 11):
    console.log("Доброго ранку");
    break;
  case (hour >= 11 && hour < 17):
    console.log("Доброго дня");
    break;
  default:
    console.log("Доброго вечора");
}
