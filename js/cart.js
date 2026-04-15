const clearBtn = document.querySelector(".clear-all-btn");
const cartList = document.querySelector(".cart-list");
const totalPriceHeadding = document.querySelector(".totalPrice");

const key = "cart";

function createMarkup() {
  cartList.innerHTML = cart
    .map(
      ({ id, img, name: itemName, price, qty }) => `
    <li class="cart-item" data-id="${id}">
        <div class="item-img-wrapper">  
        <img
            src="${img}"
            alt="${itemName}"
          />
          </div>
          <div class="item-text-wrapper">
          <h3 class="item-title">${itemName}</h3>
          <p class="item-price">${qty * price} (${qty} x ${price}) грн</p>
          <div class="item-btns-wrapper">
            <button type="button" class="item-qty-increase-btn item-btn">+</button>
            <button type="button" class="item-qty-decrease-btn item-btn">-</button>
          </div>
          </div>  
          <button type="button" class="item-del-from-cart-btn">
              Прибрати
            </button>
        </li>`,
    )
    .join("");
}

let cart = JSON.parse(localStorage.getItem(key)) ?? [];

// Init
if (cart.length !== 0) {
  clearBtn.removeAttribute("disabled");

  clearBtn.addEventListener("click", handleAllClear);

  cartList.addEventListener("click", handleRemove);
}
updateList();
updateTotalPrice();

// Handle
function handleAllClear() {
  cart = [];
  localStorage.removeItem(key);
  updateList();
  clearBtn.removeEventListener("click", handleAllClear);
  cartList.removeEventListener("click", handleRemove);
  updateTotalPrice();
}

function handleRemove(event) {
  const target = event.target;
  if (target.nodeName === "BUTTON") {
    if (target.classList.contains("item-del-from-cart-btn")) {
      target.removeEventListener("click", handleRemove);
      const itemId = Number(target.closest(".cart-item").dataset.id);
      cart = cart.filter(({ id }) => id !== itemId);
      localStorage.setItem(key, JSON.stringify(cart));
      updateList();
      updateTotalPrice();
    } else {
      updateTargetPrice(target);
    }
  } else if (target.nodeName !== "UL") {
  } else {
    return;
  }
}

// Update
function updateTotalPrice() {
  totalPriceHeadding.textContent = `Сума замовлення: ${(
    JSON.parse(localStorage.getItem(key)) ?? []
  ).reduce((acc, { qty, price }) => acc + qty * price, 0)} грн`;
}

function updateList() {
  if (cart.length === 0) {
    clearBtn.setAttribute("disabled", "true");
    cartList.innerHTML = `<li>Твій кошик пустий</li>`;
    return;
  }

  createMarkup();
}

function updateTargetPrice(target) {
  const textWherePrice = target.closest(".item-text-wrapper").children[1];
  const itemPrice = Number.parseInt(textWherePrice.textContent);
  const itemIndex = cart.findIndex(
    ({ qty, price }) => qty * price === itemPrice,
  );
  if (target.classList.contains("item-qty-increase-btn")) {
    cart[itemIndex].qty += 1;
    localStorage.setItem(key, JSON.stringify(cart));
    const { qty, price: newPrice } = cart[itemIndex];

    textWherePrice.textContent = `${qty * newPrice} (${qty} x ${newPrice}) грн`;
  } else {
    if (cart[itemIndex].qty > 1) {
      cart[itemIndex].qty -= 1;
      localStorage.setItem(key, JSON.stringify(cart));
      const { qty, price: newPrice } = cart[itemIndex];

      textWherePrice.textContent = `${qty * newPrice} (${qty} x ${newPrice}) грн`;
    }
  }
  updateTotalPrice();
}

// Other
