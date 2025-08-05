// To-Do Logic
function addTodo() {
  const input = document.getElementById("todo-input");
  const task = input.value.trim();
  if (task === "") return;

  const li = document.createElement("li");
  li.textContent = task;
  li.onclick = () => li.remove();
  document.getElementById("todo-list").appendChild(li);
  input.value = "";
}

// Product Listing Logic
const products = [
  { name: "Wireless Headphones", category: "audio", price: 120, img: "https://tse4.mm.bing.net/th/id/OIP.aOSeXluvg78lxnVFXmfECwHaJq?pid=Api&P=0&h=180" },
  { name: "Smart Watch", category: "wearables", price: 250, img: "https://tse3.mm.bing.net/th/id/OIP._RaaNiJy4M9hcyLeAop-2wHaIb?pid=Api&P=0&h=180" },
  { name: "Bluetooth Speaker", category: "audio", price: 90, img: "https://tse3.mm.bing.net/th/id/OIP.-9QYFAEuNeIXHXzPzEBMdQHaHa?pid=Api&P=0&h=180" },
  { name: "Phone Case", category: "accessories", price: 25, img: "https://tse3.mm.bing.net/th/id/OIP.WOe83Arr0bsuNNGkR_crjwHaHa?pid=Api&P=0&h=180" }
];

function renderProducts() {
  const container = document.getElementById("productContainer");
  container.innerHTML = "";
  const maxPrice = parseInt(document.getElementById("priceRange").value);
  const category = document.getElementById("categorySelect").value;
  const search = document.getElementById("searchInput").value.toLowerCase();

  let filtered = products.filter(p =>
    (category === "all" || p.category === category) &&
    p.price <= maxPrice &&
    p.name.toLowerCase().includes(search)
  );

  const sort = document.getElementById("sortSelect").value;
  if (sort === "asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "desc") filtered.sort((a, b) => b.price - a.price);

  filtered.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `<img src="${p.img}" alt="${p.name}"><h4>${p.name}</h4><p>₹${p.price}</p>`;
    container.appendChild(div);
  });
}

function filterProducts() {
  renderProducts();
}

function sortProducts() {
  renderProducts();
}

function updatePrice() {
  document.getElementById("priceValue").innerText = document.getElementById("priceRange").value;
  renderProducts();
}

window.onload = () => {
  renderProducts();
};
