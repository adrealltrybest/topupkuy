const games = {
  "Mobile Legends": [
    ["86 Diamonds", 12000],
    ["172 Diamonds", 24000],
    ["257 Diamonds", 35000],
    ["344 Diamonds", 47000]
  ],
  "Free Fire": [
    ["70 Diamonds", 10000],
    ["140 Diamonds", 19000],
    ["355 Diamonds", 47000],
    ["720 Diamonds", 92000]
  ],
  "PUBG Mobile": [
    ["60 UC", 16000],
    ["325 UC", 74000],
    ["660 UC", 145000],
    ["1800 UC", 365000]
  ],
  "Roblox": [
    ["80 Robux", 15000],
    ["400 Robux", 65000],
    ["800 Robux", 125000],
    ["1700 Robux", 245000]
  ]
};

let game = "";
let product = null;

const rp = n =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(n);

document.querySelector("#games").innerHTML =
  Object.keys(games).map(g => `
    <button class="game" onclick="openGame('${g}')">
      <div class="icon">
        ${g === "Mobile Legends" ? "⚔️" :
          g === "Free Fire" ? "🔥" :
          g === "PUBG Mobile" ? "🎯" : "🧱"}
      </div>
      <b>${g}</b>
      <small>Top up sekarang →</small>
    </button>
  `).join("");

function openGame(g) {
  game = g;
  product = null;

  document.querySelector("#gameName").textContent = g;

  document.querySelector("#nominals").innerHTML =
    games[g].map((p, i) => `
      <button class="nominal" onclick="pick(${i})">
        <b>${p[0]}</b>
        <span>${rp(p[1])}</span>
      </button>
    `).join("");

  document.querySelector("#price").textContent = "Rp0";
  document.querySelector("#checkout").classList.remove("hide");

  document.querySelector("#checkout").scrollIntoView({
    behavior: "smooth"
  });
}

function pick(i) {
  product = games[game][i];

  document.querySelectorAll(".nominal").forEach((x, n) => {
    x.classList.toggle("selected", n === i);
  });

  document.querySelector("#price").textContent = rp(product[1]);
}

function hideCheckout() {
  document.querySelector("#checkout").classList.add("hide");
}

function makeOrder() {
  const uid = document.querySelector("#uid").value.trim();
  const sid = document.querySelector("#sid").value.trim();
  const pay = document.querySelector("#pay").value;

  if (!uid || !product) {
    alert("Isi User ID dan pilih nominal dulu.");
    return;
  }

  const id = "TP" + Math.floor(10000000 + Math.random() * 90000000);

  const order = {
    id,
    game,
    uid,
    sid: sid || "-",
    product: product[0],
    price: product[1],
    pay,
    status: "PENDING"
  };

  localStorage.setItem(
    "order_" + id,
    JSON.stringify(order)
  );

  document.querySelector("#orderId").value = id;

  document.querySelector("#result").innerHTML = `
    Pesanan <b>${id}</b> dibuat.<br>
    Total: <b>${rp(order.price)}</b><br>
    Status: <span class="status">PENDING</span><br>
    <small>
      Versi demo: pembayaran dan top up otomatis belum terhubung.
    </small>
  `;

  document.querySelector("#cek").scrollIntoView({
    behavior: "smooth"
  });
}

function check() {
  const id = document.querySelector("#orderId").value.trim();
  const data = localStorage.getItem("order_" + id);
  const result = document.querySelector("#result");

  if (!data) {
    result.innerHTML =
      "Pesanan tidak ditemukan di perangkat ini.";
    return;
  }

  const order = JSON.parse(data);

  result.innerHTML = `
    <b>${order.game}</b> — ${order.product}<br>
    User ID: ${order.uid}<br>
    Total: <b>${rp(order.price)}</b><br>
    Status: <span class="status">${order.status}</span>
  `;
}
