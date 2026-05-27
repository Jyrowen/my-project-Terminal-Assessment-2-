document.addEventListener("DOMContentLoaded", function () {

  // 1. FORM VALIDATION
  const form = document.getElementById("crewForm");
  const successMsg = document.getElementById("successMsg");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    form.classList.add("was-validated");
    if (form.checkValidity()) {
      successMsg.classList.remove("d-none");
      form.reset();
      form.classList.remove("was-validated");
      setTimeout(function () {
        successMsg.classList.add("d-none");
      }, 3000);
    }
  });

  // 2. LIKE BUTTONS (toggle heart on each card)
  document.querySelectorAll(".like-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.textContent = btn.textContent === "🤍" ? "❤️" : "🤍";
    });
  });

  // 3. MODAL SUBMIT (show alert then close)
  document.getElementById("modalSubmit").addEventListener("click", function () {
    const name = document.getElementById("modalName").value.trim();
    if (name === "") {
      alert("Please enter your pirate name!");
      return;
    }
    alert("Welcome aboard, " + name + "! ☠");
    bootstrap.Modal.getInstance(document.getElementById("joinModal")).hide();
  });

});
