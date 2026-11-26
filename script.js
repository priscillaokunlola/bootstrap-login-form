const form = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("togglePassword");
const toggleIcon = document.getElementById("toggleIcon");
const successMsg = document.getElementById("successMsg");


toggleBtn.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  toggleIcon.className = isHidden ? "bi bi-eye-slash" : "bi bi-eye";
});


form.addEventListener("submit", (event) => {
  event.preventDefault(); 


  if (!form.checkValidity()) {
    event.stopPropagation();
    successMsg.classList.add("d-none");
  } else {
    successMsg.classList.remove("d-none");
  }


  form.classList.add("was-validated");
});
