function addBook() {
  let bookName = document.getElementById("bookName").value.trim();
  let authorName = document.getElementById("authorName").value.trim();

  if(bookName === "" || authorName === "") return;

  let table = document.getElementById("bookTable");
  let row = table.insertRow();

  let cell1 = row.insertCell(0);
  let cell2 = row.insertCell(1);
  let cell3 = row.insertCell(2);

  cell1.innerHTML = bookName;
  cell2.innerHTML = authorName;
  cell3.innerHTML = `
    <button onclick="editBook(this)">Edit</button>
    <button onclick="deleteBook(this)">Delete</button>
  `;

  document.getElementById("bookName").value = "";
  document.getElementById("authorName").value = "";
}

function deleteBook(btn) {
  let row = btn.parentElement.parentElement;
  row.remove();
}

function editBook(btn) {
  let row = btn.parentElement.parentElement;
  let bookName = row.cells[0].innerHTML;
  let authorName = row.cells[1].innerHTML;

  document.getElementById("bookName").value = bookName;
  document.getElementById("authorName").value = authorName;

  row.remove();
}
