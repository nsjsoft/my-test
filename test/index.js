/*
const obj = require('./commonJS');
const {a, b, c} = require('./commonJS');

console.log(obj.a);
console.log(a);

//const { a, b, c} = require('./commonJS');

console.log('NSJ');

const app = function() {
  console.log("함수호출");
}

app();

(function() {
  console.log('함수호출');
})

!function() {
  console.log('this code runs immediately.');
}();
*/

function func(n, callback) {
  setTimeout(() => {
    const i = n + 1;
    console.log(i);
    if(callback){
      callback(i);
    }
  }, 1000);
}

func(0, n => {
  func(n, n => {
    func(n, n => {
      func(n, n => {
        console.log('끝!');
      });
    });
  });
});

function sum1(a, b) {
  return a + b;
}

let sum2 = (a, b) => {
  return a + b;
}

const sum3 = (a, b) => a + b;