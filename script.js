(function () {

  
  const itemsData=[
{ id:1, name:"Dal Fry", category:"Main",price:25, emoji:"🍲"},
{id:2, name:"Steamed Rice", category:"Main", price:20, emoji:"🍚"},
{id:3, name:"Jeera Rice", category:"Main", price:25, emoji:"🍙"},
{id:4, name:"Roti(2 pcs)", category:"Bread",price:15, emoji:"🫓"},
{id:5, name:"Paneer Lababdar", category:"Main",price:20, emoji:"🥘"},
{id:6, name:"Paneer Masala", category:"Main",price:40, emoji:"🫕"},
{id:7, name:"Lassi", category:"Drink",price:15, emoji:"🍶"},
{id:8, name:"Raas Malai", category:"Side",price:20, emoji:"🧉"}
];

  const cart = {};

  const itemsDiv = document.getElementById("items");
  const summaryDiv = document.getElementById("summary");
  const totalsDiv = document.getElementById("totals");

  function renderItems() {

    for (let i = 0; i < itemsData.length; i++) {

      const item = itemsData[i];

      const div = document.createElement("div");

      div.innerHTML =
        item.emoji + " " + item.name +
        " (" + item.category + ") Rs" + item.price +
        " <button data-id='" + item.id + "'>Add</button>";

      div.setAttribute("data-category", item.category);

      itemsDiv.appendChild(div);
    }
  }

  renderItems();

  itemsDiv.addEventListener("click", function (e) {

    if (e.target.tagName === "BUTTON") {

      const id = e.target.getAttribute("data-id");

      let item;

      for (let i = 0; i < itemsData.length; i++) {
        if (itemsData[i].id == id) {
          item = itemsData[i];
        }
      }

      if (!cart[id]) {
        cart[id] = { id: item.id, name: item.name, price: item.price, qty: 1 };

        e.target.innerText = "Added";
      }

      updateSummary();
    }
  });


  function updateSummary() {

    summaryDiv.innerHTML = "";

    let subtotal = 0;
    let count = 0;

    for (let key in cart) {

      const item = cart[key];

      const div = document.createElement("div");

      div.innerHTML =
        item.name +
        " <button data-act='dec' data-id='" + item.id + "'>-</button> " +
        item.qty +
        " <button data-act='inc' data-id='" + item.id + "'>+</button> " +
        " Rs" + (item.price * item.qty);

      summaryDiv.appendChild(div);

      subtotal += item.price * item.qty;
      count += item.qty;
    }

    updateTotals(subtotal, count);
  }


  summaryDiv.addEventListener("click", function (e) {

    const id = e.target.getAttribute("data-id");
    const act = e.target.getAttribute("data-act");

    if (!id) return;

    if (act === "inc") {
      cart[id].qty++;
    }

    if (act === "dec") {
      cart[id].qty--;

      if (cart[id].qty === 0) {
        delete cart[id];

        const btn = document.querySelector("button[data-id='" + id + "']");
        if (btn) btn.innerText = "Add";
      }
    }

    updateSummary();
  });


  function updateTotals(subtotal, count) {

    const fee = subtotal * 0.05;
    const gst = (subtotal + fee) * 0.05;
    const total = subtotal + fee + gst;

    totalsDiv.innerHTML =
      "Items: " + count + "<br>" +
      "Subtotal: ₹" + subtotal + "<br>" +
      "Fee: ₹" + fee.toFixed(2) + "<br>" +
      "GST: ₹" + gst.toFixed(2) + "<br>" +
      "<b>Total: ₹" + total.toFixed(2) + "</b>";
  }


  document.getElementById("filters").addEventListener("click", function (e) {

    if (e.target.tagName !== "BUTTON") return;

    const cat = e.target.getAttribute("data-cat");

    const cards = itemsDiv.children;

    for (let i = 0; i < cards.length; i++) {

      const cardCat = cards[i].getAttribute("data-category");

      if (cat === "All" || cardCat === cat) {
        cards[i].style.display = "block";
      } else {
        cards[i].style.display = "none";
      }
    }
  });


  document.getElementById("orderBtn").addEventListener("click", function () {

    let empty = true;

    for (let key in cart) {
      empty = false;
    }

    if (empty) {
      alert("Add at least one item!");
      return;
    }

    document.body.innerHTML = "<h1>Order Confirmed </h1>";
  });

})();