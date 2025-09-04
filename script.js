// show current year
document.getElementById("year").textContent = new Date().getFullYear();

// form validation
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add("was-validated");
    status.textContent = "Fix errors above.";
    status.className = "text-danger small";
    return;
  }
  status.textContent = "Message sent (demo).";
  status.className = "text-success small";
  form.reset();
  form.classList.remove("was-validated");
});
