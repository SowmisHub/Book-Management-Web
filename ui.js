export function openModal(bookId, currentAuthor) {
  document.getElementById("updateBookId").value = bookId;
  document.getElementById("newAuthor").value = currentAuthor;
  document.getElementById("updateModal").classList.add("active");
}

export function closeModal() {
  document.getElementById("updateModal").classList.remove("active");
}

export function showToast(message, type = "") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = `toast show ${type}`;

  setTimeout(() => {
    toast.className = "toast";
  }, 3000);
}
