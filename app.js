import {
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

import { db, booksCollection } from "./firebase.js";
import { openModal, closeModal, showToast } from "./ui.js";

// Add Book
document.getElementById("addBookForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const book = {
    title: title.value.trim(),
    author: author.value.trim(),
    price: parseFloat(price.value),
    coverImageURL: coverImageURL.value.trim()
  };

  try {
    await addDoc(booksCollection, book);
    e.target.reset();
    showToast("Book added successfully!", "success");
  } catch (err) {
    showToast("Error adding book", "error");
  }
});

// Realtime books
onSnapshot(booksCollection, (snapshot) => {
  const books = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  renderBooks(books);
});

// Render books
function renderBooks(books) {
  const grid = document.getElementById("bookGrid");

  if (!books.length) {
    grid.innerHTML = `<p class="loading">No books yet.</p>`;
    return;
  }

  grid.innerHTML = books
    .map(
      (b) => `
    <div class="book-card">
      <img class="book-cover" src="${b.coverImageURL || "https://via.placeholder.com/400"}">

      <div class="book-info">
        <h3 class="book-title">${b.title}</h3>
        <p class="book-author">by ${b.author}</p>
        <p class="book-price">$${b.price}</p>
      </div>

      <div class="book-details" id="details-${b.id}">
        <div class="book-details-content">
          <p><strong>Title:</strong> ${b.title}</p>
          <p><strong>Author:</strong> ${b.author}</p>
          <p><strong>Price:</strong> $${b.price}</p>
        </div>
      </div>

      <div class="card-actions">
        <button class="card-btn btn-update" onclick="openModal('${b.id}','${b.author}')">Update</button>
        <button class="card-btn btn-delete" onclick="deleteBook('${b.id}')">Delete</button>
        <button class="card-btn btn-view" onclick="toggleDetails('${b.id}')">View</button>
      </div>
    </div>`
    )
    .join("");
}

window.toggleDetails = function (id) {
  document.getElementById(`details-${id}`).classList.toggle("expanded");
};

window.deleteBook = async function (bookId) {
  if (!confirm("Delete this book?")) return;

  try {
    await deleteDoc(doc(db, "books", bookId));
    showToast("Book deleted", "success");
  } catch {
    showToast("Error deleting book", "error");
  }
};

window.saveAuthorUpdate = async function () {
  const id = document.getElementById("updateBookId").value;
  const newAuthor = document.getElementById("newAuthor").value.trim();

  if (!newAuthor) {
    showToast("Enter an author", "error");
    return;
  }

  try {
    await updateDoc(doc(db, "books", id), { author: newAuthor });
    closeModal();
    showToast("Author updated!", "success");
  } catch {
    showToast("Error updating author", "error");
  }
};

// expose modal functions to global
window.openModal = openModal;
window.closeModal = closeModal;
