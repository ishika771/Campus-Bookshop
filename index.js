
let cart = [];

function addToCart(name, price) {

    let book = {
        name: name,
        price: price
    };

    cart.push(book);

    displayCart();
}

function displayCart() {

    let cartItems = document.getElementById("cart-items");
    let total = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<li>No books added yet.</li>";
    }

    for (let i = 0; i < cart.length; i++) {

        total = total + cart[i].price;

        let li = document.createElement("li");

        li.innerHTML = cart[i].name +
            " - ₹" + cart[i].price;

        let removeButton = document.createElement("button");

        removeButton.innerHTML = "Remove";
        removeButton.className = "remove-btn";

        removeButton.onclick = function() {
            removeBook(i);
        };

        li.appendChild(removeButton);

        cartItems.appendChild(li);
    }

    document.getElementById("total").innerHTML = total;
}

function removeBook(index) {

    cart.splice(index, 1);

    displayCart();
}

function clearCart() {

    cart = [];

    displayCart();
}
