function togglePass() {
  let input = document.getElementById("password");
  input.type = input.type === "password" ? "text" : "password";
}


document.getElementById("check").addEventListener("change", togglePass);

const btn = document.getElementById("btn");

btn.addEventListener("click", function (e) {
  e.preventDefault();

  let name = document.getElementById("name");
  let email = document.getElementById("email");
  let password = document.getElementById("password");
  let phone = document.getElementById("phone");
  let errorBox = document.getElementById("form-error");

  let inputs = document.querySelectorAll("input:not(#check)");
  let hasError = false;

  inputs.forEach(function (input) {
    if (input.value.trim() === "") {
      input.style.border = "2px solid red";
      input.style.backgroundColor = "#ffdddd";
      hasError = true;
    } else {
      input.style.border = "2px solid green";
      input.style.backgroundColor = "white";
    }
  });

  if (hasError) {
    errorBox.innerText = "Please fill all fields correctly";
    errorBox.style.color = "red";
    return;
  }

  errorBox.innerText = "";

  btn.innerHTML = "Loading ...";

  localStorage.setItem("name", name.value);
  localStorage.setItem("email", email.value);
  localStorage.setItem("password", password.value);
  localStorage.setItem("phone", phone.value);

  setTimeout(() => {
    window.location.href = "home.html";
  }, 800);
});

let btn2 = document.getElementById("changeBtn");

if (btn2) {
  btn2.addEventListener("click", function () {
    window.location.href = "New.html";
  });
}