

document.addEventListener("DOMContentLoaded", function () {

  document.querySelectorAll(".navbar-burger").forEach(function (burger) {
    burger.addEventListener("click", function () {
      var menu = document.getElementById(burger.dataset.target);
      burger.classList.toggle("is-active");
      menu.classList.toggle("is-active");
      burger.setAttribute("aria-expanded", burger.classList.contains("is-active"));
    });
  });

 
  function closeModal(modal) { modal.classList.remove("is-active"); }
  document.querySelectorAll("[data-target^='modal-']").forEach(function (button) {
    button.addEventListener("click", function () {
      document.getElementById(button.dataset.target).classList.add("is-active");
    });
  });
  document.querySelectorAll(".modal-background, .modal .delete, .modal [data-close]").forEach(function (el) {
    el.addEventListener("click", function () { closeModal(el.closest(".modal")); });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      document.querySelectorAll(".modal.is-active").forEach(closeModal);
    }
  });

  var form = document.querySelector(".booking-form");
  if (!form) { return; }
  var tour = form.querySelector("#booking-tour");
  var people = form.querySelector("#booking-people");
  var total = document.querySelector(".price-summary__total");
  var detail = document.querySelector(".price-summary__detail");

  function updatePrice() {
    var option = tour.options[tour.selectedIndex];
    var unit = Number(option.dataset.price);
    var count = Math.max(1, Number(people.value) || 1);
    var guide = form.querySelector("input[name='formule']:checked").value === "prive" ? 40 : 0;
    var sum = (unit + guide) * count;
    total.textContent = sum + " DT";
    detail.textContent = option.text.split(" (")[0] + " · " + count + " personne(s)" + (guide ? " · guide privé" : "");
  }
  form.addEventListener("input", updatePrice);
  form.addEventListener("change", updatePrice);
  updatePrice();

  var wanted = new URLSearchParams(window.location.search).get("circuit");
  if (wanted && tour.querySelector("option[value='" + wanted + "']")) {
    tour.value = wanted;
    updatePrice();
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    document.querySelector(".confirm-summary").textContent = detail.textContent + " – total " + total.textContent;
    document.getElementById("modal-confirmation").classList.add("is-active");
  });
});
