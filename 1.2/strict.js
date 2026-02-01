"use strict";

x = 10; // ReferenceError
console.log(x);

function test() {
  y = 20; // ReferenceError
}

test();
console.log(y);

// Strict mode blocks undeclared variables
