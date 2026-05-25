const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you! Your registration has been submitted.");
  form.reset();
});