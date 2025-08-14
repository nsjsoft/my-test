#!/usr/bin/env node
var greeting = require('@nsj0409/hi');
//console.log(process.argv[0] + ' ' + process.argv[1]);
//console.log(process.argv[0] + ' ' + process.argv[2]);
console.log('Greeting : ' + greeting[process.argv[2]]);