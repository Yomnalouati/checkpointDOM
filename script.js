const cards = document.querySelectorAll(".card-body");
const totalDisplay = document.querySelector(".total");

// 🧮 Update total price
function updateTotal() {
  let total = 0;

  cards.forEach(card => {
    const quantity = parseInt(card.querySelector(".quantity").innerText);
    const unitPriceText = card.querySelector(".unit-price").innerText;
    const price = parseFloat(unitPriceText.replace("$", ""));

    total += quantity * price;
  });

  totalDisplay.innerText = total + " $";
}

// Loop through each product card
cards.forEach(card => {
  const plusBtn = card.querySelector(".fa-plus-circle");
  const minusBtn = card.querySelector(".fa-minus-circle");
  const trashBtn = card.querySelector(".fa-trash-alt");
  const heartBtn = card.querySelector(".fa-heart");
  const quantitySpan = card.querySelector(".quantity");

  // ➕ Increase quantity
  plusBtn.addEventListener("click", () => {
    quantitySpan.innerText = parseInt(quantitySpan.innerText) + 1;
    updateTotal();
  });

  // ➖ Decrease quantity
  minusBtn.addEventListener("click", () => {
    let qty = parseInt(quantitySpan.innerText);
    if (qty > 0) {
      quantitySpan.innerText = qty - 1;
      updateTotal();
    }
  });

  // 🗑️ Delete item
  trashBtn.addEventListener("click", () => {
    card.remove();
    updateTotal();
  });

  // ❤️ Like toggle
  heartBtn.addEventListener("click", () => {
    heartBtn.classList.toggle("text-danger");
  });
});

// Initial total
updateTotal();