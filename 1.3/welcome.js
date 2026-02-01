function welcomeUser(name = "Guest", isMember) {
  if (isMember === true) {
    console.log(`Welcome back, VIP ${name}!`);
  } else {
    console.log(`Hello and welcome, ${name}!`);
  }
}

// Function calls (all possible outputs)

// 1. Member with a name
welcomeUser("Abdul Hafiz", true);

// 2. Non-member with a name
welcomeUser("Abdul Basit", false);

// 3. Member with default name
welcomeUser(undefined, true);

// 4. Non-member with default name
welcomeUser(undefined, false);
