// ==============================
// BOOKNEST LIBRARY
// ==============================

const uploadBtn = document.getElementById("uploadBtn");
const pdfUpload = document.getElementById("pdfUpload");
const booksGrid = document.querySelector(".books-grid");
const search = document.getElementById("search");

// Load saved books
let books = JSON.parse(localStorage.getItem("books")) || [];

// Open file picker
uploadBtn.addEventListener("click", () => {
    pdfUpload.click();
});

// Upload PDF
pdfUpload.addEventListener("change", (event) => {

    const file = event.target.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
        alert("Please upload a PDF file.");
        return;
    }

    const book = {
        id: Date.now(),
        title: file.name.replace(".pdf", ""),
        author: "Unknown",
        progress: 0,
        fileName: file.name
    };

    books.push(book);

    saveBooks();

    displayBooks();

});

// Save to Local Storage
function saveBooks() {
    localStorage.setItem("books", JSON.stringify(books));
}

// Display Books
function displayBooks() {

    booksGrid.innerHTML = "";

    if (books.length === 0) {

        booksGrid.innerHTML = `
            <h2 style="grid-column:1/-1;text-align:center;">
                📚 No books uploaded yet.
            </h2>
        `;

        return;
    }

    books.forEach(book => {

        booksGrid.innerHTML += `

        <div class="book">

            <i class="fa-solid fa-book"></i>

            <h3>${book.title}</h3>

            <p>${book.author}</p>

            <div class="progress-bar">

                <div
                    class="progress"
                    style="width:${book.progress}%;">
                </div>

            </div>

            <span>${book.progress}% Completed</span>

            <button onclick="continueReading(${book.id})">

                Continue Reading

            </button>

            <button
                onclick="deleteBook(${book.id})"
                style="
                margin-top:10px;
                background:#ff4d4d;">

                Delete

            </button>

        </div>

        `;

    });

}

// Delete Book
function deleteBook(id) {

    books = books.filter(book => book.id !== id);

    saveBooks();

    displayBooks();

}

// Continue Reading
function continueReading(id) {

    const book = books.find(book => book.id === id);

    alert(
        `Opening "${book.title}"...\n\nPDF Reader will be added in the next step!`
    );

}

// Search Books
search.addEventListener("keyup", () => {

    const value = search.value.toLowerCase();

    const cards = document.querySelectorAll(".book");

    cards.forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(value)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});

// Initial Display
displayBooks();