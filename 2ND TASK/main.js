function validateContactForm() {
  const name = document.getElementById("userName").value.trim();
  const email = document.getElementById("userEmail").value.trim();
  const message = document.getElementById("formMessage");

  if (!name || !email) {
    message.style.color = "red";
    message.textContent = "Please fill in all fields.";
    return false;
  }

  message.style.color = "green";
  message.textContent = "Thank you! Your message has been received.";
  return false; // Prevent actual submission for demo
}
function switchTheme() {
  document.body.classList.toggle("dark-theme");
}
