const form = document.getElementById("regForm");
const tbody = document.querySelector("#summary tbody");
const cards = document.getElementById("cards");

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = {
    first: form.first.value.trim(),
    last: form.last.value.trim(),
    email: form.email.value.trim(),
    prog: form.prog.value.trim(),
    year: form.year.value,
    interests: form.interests.value.split(",").map(i => i.trim()).filter(i => i),
    photo: form.photo.value.trim()
  };

  let valid = true;
  document.querySelectorAll(".error").forEach(err => err.textContent = "");

  if (!data.first) { document.getElementById("err-first").textContent = "Required"; valid = false; }
  if (!data.last) { document.getElementById("err-last").textContent = "Required"; valid = false; }
  if (!validateEmail(data.email)) { document.getElementById("err-email").textContent = "Invalid email"; valid = false; }
  if (!data.prog) { document.getElementById("err-prog").textContent = "Required"; valid = false; }
  if (!data.year) { document.getElementById("err-year").textContent = "Select year"; valid = false; }

  if (!valid) {
    document.getElementById("live").textContent = "Fix errors before submitting.";
    return;
  }

  addEntry(data);
  form.reset();
});

function addEntry(data) {
  // Card
  const card = document.createElement("div");
  card.className = "card-person";
  card.innerHTML = `
    <img src="${data.photo || "https://placehold.co/128"}" alt="">
    <div>
      <h3>${data.first} ${data.last}</h3>
      <p><span class="badge">${data.prog}</span> <span class="badge">Year ${data.year}</span></p>
      <p>${data.interests.join(", ")}</p>
      <button class="remove">Remove</button>
    </div>`;
  cards.prepend(card);

  // Table
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${data.first} ${data.last}</td>
    <td>${data.prog}</td>
    <td>${data.year}</td>
    <td>${data.interests.join(", ")}</td>
    <td><button class="remove">Remove</button></td>`;
  tbody.prepend(tr);

  // Remove sync
  card.querySelector(".remove").addEventListener("click", () => {
    card.remove(); tr.remove();
  });
  tr.querySelector(".remove").addEventListener("click", () => {
    card.remove(); tr.remove();
  });
}
