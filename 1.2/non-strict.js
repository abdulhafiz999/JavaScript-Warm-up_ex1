// ===== NON-STRICT MODE =====

x = 10;
console.log(x);

function test() {
  y = 20;
}

test();
console.log(y);

// Works fine: x and y become global variables
