const form = document.querySelector("#digest-form");
const email = document.querySelector("#email");
const message = document.querySelector(".form-message");

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!email.validity.valid) {
    message.textContent = "Enter a valid email address to join the digest.";
    email.focus();
    return;
  }

  message.textContent = "Thanks. The next route will arrive in your inbox.";
  form.reset();
});
