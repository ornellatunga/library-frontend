// Ensure the DOM is fully loaded before JS runs
document.addEventListener("DOMContentLoaded", function() {
    const addBtn = document.getElementById("addBtn");
    const bookInput = document.getElementById("bookInput");
    const bookList = document.getElementById("bookList");

    addBtn.onclick = function() {
        const bookName = bookInput.value.trim();

        if (bookName === "") {
            alert("Please enter a book name");
            return;
        }

        // Create a new list item
        const li = document.createElement("li");
        li.textContent = bookName;

        // Add it to the list
        bookList.appendChild(li);

        // Clear input field
        bookInput.value = "";
    }
});
