Q1
let nickname = 'YUTANIRYOTA';
let age = '26';
let call = '私のニックネームは' + nickname + 'です。年齢は' + age + 'です。';
console.log(call);


Q2
let languages = ['JavaScript', 'PHP', 'Ruby', 'Python', 'Go'];
let like = '私の好きな言語は'+ languages[0] +'です。次は'+ languages[3] +'を勉強してみたいです。';
console.log(like);


Q3
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(user.age);


Q4
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];
console.log(playerList[1].favorites[1]);


Q5
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];
let num = playerList[0].age + playerList[1].age + playerList[2].age;
console.log(num/3);


Q6
function sayHello() {
  console.log('Hello');
}
sayHello();
const sayWorld = function() {
  console.log("World");
};
sayWorld();



Q7
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
user.birthday = '2000-09-27';
user.sayHello = function() {
  console.log("Hello！");
};
user.sayHello();


Q8
let calc = {};
calc.add = function(x, y) {
  console.log(x + y);
};
calc.subtract = function(x, y) {
  console.log(x - y);
};

calc.multiply = function(x, y) {
  console.log(x * y);
};
calc.divide = function(x, y) {
  console.log(x / y);
};
calc.add(4, 3);
calc.subtract(11, 1);
calc.multiply(7, 7);
calc.divide(10, 2);


Q9
function remainder(x, y) {
  return x % y;
}
const result = remainder(5, 3);
console.log(`5 を 3 で割った余りは ${result} です。`);


Q10
// function foo() { let x = 1; }のxは、
// foo関数内のスコープにしか存在せず、
// 外部からは参照できないため、エラーが出力される。

Q11
const randomNumber = Math.floor(Math.random() * 10);
console.log(randomNumber);

Q12
setTimeout(function() {
  console.log("3秒経過しました！");
}, 3000);

Q13
let num = 0;

if (num > 0) {
  console.log("num is greater than 0");
} else if (num === 0) {
  console.log("num is 0");
} else {
  console.log("num is less than 0");
}

Q14
let numbers = [];
for (let i = 0; i < 100; i++) {
  numbers.push(i);
}
console.log(numbers);

Q15
let mixed = [4, '2', 5, '8', '9', 0, 1];

let result = mixed.map(element => {
  if (typeof element === 'number') {
    if (element % 2 === 0) {
      return 'even';
    } else {
      return 'odd';
    }
  } else {
    return 'not number';
  }
});

console.log(result);
