const Library = (function () {
    
    const books = [];

    const addBook = (book) => books.push(book);

    const getBooks = () => books;

    const removeBook = (book) => {
        books.filter(b => b.id !== book.id);
    }

    const findBookByID = (id) => {
        return books.find(book => book.id === id);
    };

    return {addBook, getBooks, removeBook, findBookByID};

})();

class Book {

    constructor(name, author, numPages, haveRead) {
        this.id = crypto.randomUUID();
        this.name = name;
        this.author = author;
        this.numPages = numPages;
        this.haveRead = haveRead;
    }

    toggleRead() {
        this.haveRead = !this.haveRead;
    }

}

const domController = (function (library) {

    // DOM Elements
    const form = document.querySelector(".new-book-form");
    const webpage = document.querySelector(".container");
    const content = document.querySelector(".content");
    

    // DOM Methods
    const displayBooks = () => {

        const existingCards = content.querySelectorAll(".book");

        console.table(library.getBooks());

        existingCards.forEach(card => card.remove());

        // Rebuild the UI from the current library
        for (let book of library.getBooks()) {
            let bookCard = createBookCard(book);
            content.appendChild(bookCard);
        }

    }
    
    const createBookCard = (book) => {
        
        const { id, name, author, numPages, haveRead } = book;

        // Main container
        const bookDiv = document.createElement("div");
        bookDiv.className = "book";
        bookDiv.id = id;
        bookDiv.style.borderRight = `6px solid ${haveRead ? "#A3B18A" : "#6A2E2A"}`;

        // Delete button
        const deleteBtn = document.createElement("i");
        deleteBtn.className = "fa-solid fa-xmark delete-book";
        bookDiv.appendChild(deleteBtn);

        // Left section (title)
        const bookLeft = document.createElement("div");
        bookLeft.className = "book-left";

        const titleElem = document.createElement("h1");
        titleElem.className = "book-title";
        titleElem.textContent = name;

        bookLeft.appendChild(titleElem);

        // Right section (book info & toggle)
        const bookRight = document.createElement("div");
        bookRight.className = "book-right";

        const makeInfo = (label, value) => {
            const p = document.createElement("p");
            p.className = "book-info";
            p.textContent = `${label}: ${value}`;
            return p;
        };

        bookRight.append(
            makeInfo("Author", author),
            makeInfo("Pages", numPages),
            makeInfo("Read", haveRead ? "Yes" : "No")
        );

        // Toggle button
        const toggleBtn = document.createElement("button");
        toggleBtn.className = "toggle-read-btn";
        toggleBtn.textContent = "Toggle Read";
        toggleBtn.dataset.id = id;

        bookRight.appendChild(toggleBtn);

        // Assemble card
        bookDiv.append(bookLeft, bookRight);

        return bookDiv;

    }

    // Event Listeners
    webpage.addEventListener("click", function(event) {
        
        if (event.target.matches("#add") || event.target.matches(".fa-solid.fa-xmark.close-form")) {
            event.preventDefault();

            console.log("Clicked add book or close form");
            if (form.style.display === "block") {
                form.style.display = "none";
            } else {
                form.style.display = "block";
            }
        } 

        else if (event.target.matches(".fa-solid.fa-xmark.delete-book")) {
            const bookCard = event.target.closest(".book");
            const book = library.findBookByID(bookCard);


            // Remove from DOM
            bookCard.remove();

            // Remove from array
            library.removeBook(book);

            console.log("📚 myLibrary AFTER deletion:", library.getBooks());
        }

        else if (event.target.matches(".toggle-read-btn")) {
            const bookCard = event.target.closest(".book");
            
            const id = bookCard.id;
            let book = library.findBookByID(id);
            book.toggleRead();
            displayBooks();
        }

    })

    bookForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Pull values from the form
        const name = document.querySelector("#title").value.trim();
        const author = document.querySelector("#author").value.trim();
        const pages = document.querySelector("#pages").value.trim();
        const read = document.querySelector("#read").value === "true"; 

        let book = new Book(name, author, pages, read);
        library.addBook(book);

        displayBooks();

        // Optional: Reset form after submission
        bookForm.reset();
        form.style.display = "none";
    });



})(Library);