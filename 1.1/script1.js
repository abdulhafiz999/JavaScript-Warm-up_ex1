// Get references to the DOM elements
const messageElement = document.getElementById("message");
const revealButton = document.getElementById("revealBtn");

// Add click event listener to the button
revealButton.addEventListener("click", function () {
  // Change the paragraph text
  messageElement.textContent = "JavaScript is running!";

  // Change the button text
  revealButton.textContent = "Done!";
});
