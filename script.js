function toggleRead(btn){
  const book = btn.closest(".book");
  book.dataset.read = book.dataset.read === "true" ? "false" : "true";
}

function toggleFav(btn){
  const book = btn.closest(".book");
  book.dataset.fav = book.dataset.fav === "true" ? "false" : "true";
}

function filter(type){
  const books = document.querySelectorAll(".book");

  books.forEach(b => {
    if(type === "all") b.style.display = "block";
    if(type === "read") b.style.display = b.dataset.read === "true" ? "block" : "none";
    if(type === "fav") b.style.display = b.dataset.fav === "true" ? "block" : "none";
  });
}

function openModal(btn){
  const text = btn.closest(".book").querySelector("p").innerText;
  document.getElementById("modalText").innerText = text;
  document.getElementById("modal").style.display = "flex";
}

function closeModal(){
  document.getElementById("modal").style.display = "none";
}