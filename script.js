let cards = document.querySelectorAll(".card");
let selectedPlan = document.getElementById("selected-plan");
let selectedPrice = document.getElementById("selected-price");

cards.forEach(card => {
  card.addEventListener("click", function () {

    cards.forEach(c => c.classList.remove("active"));

    this.classList.add("active");

    let plan = this.getAttribute("data-plan");
    let price = this.getAttribute("data-price");

    selectedPlan.textContent = plan;
    selectedPrice.textContent = price;
  });
});
