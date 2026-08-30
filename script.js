/* ========================================
   BOOKSWAP - COMPLETE JAVASCRIPT
   Works with:
   index.html
   browse.html
   addbook.html
   exchange.html
======================================== */


/* ========================================
   BROWSE PAGE - FAVORITE BUTTON
======================================== */

function toggleFavorite(button) {
    button.classList.toggle("liked");

    if (button.classList.contains("liked")) {
        button.innerHTML = "♥";
    } else {
        button.innerHTML = "♡";
    }
}


/* ========================================
   BROWSE PAGE - FILTER BOOKS
======================================== */

function filterBooks() {

    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");

    /* Agar Browse page nahi hai to function stop */
    if (!searchInput || !categoryFilter) {
        return;
    }

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const selectedConditions = [];

    document.querySelectorAll(
        '.check input[type="checkbox"]:checked'
    ).forEach(function (checkbox) {

        selectedConditions.push(checkbox.value);

    });


    const books = document.querySelectorAll(".browse-book-card");

    let visibleBooks = 0;


    books.forEach(function (book) {

        const title = book.dataset.title.toLowerCase();
        const category = book.dataset.category;
        const condition = book.dataset.condition;


        /* Search check */
        const matchesSearch =
            title.includes(searchText);


        /* Category check */
        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;


        /* Condition check */
        const matchesCondition =
            selectedConditions.length === 0 ||
            selectedConditions.includes(condition);


        /* Show / Hide */
        if (
            matchesSearch &&
            matchesCategory &&
            matchesCondition
        ) {

            book.style.display = "block";
            visibleBooks++;

        } else {

            book.style.display = "none";

        }

    });


    /* Book count */
    const bookCount = document.getElementById("bookCount");

    if (bookCount) {

        bookCount.textContent =
            "Showing " + visibleBooks +
            " book" +
            (visibleBooks !== 1 ? "s" : "") +
            " available";

    }


    /* No results message */
    const noResults = document.getElementById("noResults");

    if (noResults) {

        if (visibleBooks === 0) {
            noResults.style.display = "block";
        } else {
            noResults.style.display = "none";
        }

    }

}


/* ========================================
   BROWSE PAGE - CLEAR FILTERS
======================================== */

function clearFilters() {

    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");

    if (searchInput) {
        searchInput.value = "";
    }

    if (categoryFilter) {
        categoryFilter.value = "all";
    }


    document.querySelectorAll(
        '.check input[type="checkbox"]'
    ).forEach(function (checkbox) {

        checkbox.checked = false;

    });


    filterBooks();

}


/* ========================================
   ADD BOOK PAGE - IMAGE PREVIEW
======================================== */

function previewImage(event) {

    const imagePreview =
        document.getElementById("imagePreview");

    const uploadContent =
        document.getElementById("uploadContent");


    const file = event.target.files[0];


    if (file && imagePreview) {

        const reader = new FileReader();


        reader.onload = function (e) {

            imagePreview.src = e.target.result;

            imagePreview.style.display = "block";


            if (uploadContent) {
                uploadContent.style.display = "none";
            }

        };


        reader.readAsDataURL(file);

    }

}


/* ========================================
   ADD BOOK PAGE - FORM SUBMIT
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    const addBookForm =
        document.getElementById("addBookForm");


    if (addBookForm) {

        addBookForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                /* Input values */
                const title =
                    document.getElementById("bookTitle").value.trim();

                const author =
                    document.getElementById("authorName").value.trim();

                const category =
                    document.getElementById("bookCategory").value;

                const condition =
                    document.getElementById("bookCondition").value;


                /* Extra validation */
                if (
                    title === "" ||
                    author === "" ||
                    category === "" ||
                    condition === ""
                ) {

                    alert(
                        "Please fill all required book details!"
                    );

                    return;

                }


                /* Success message */
                const successMessage =
                    document.getElementById("successMessage");


                if (successMessage) {

                    successMessage.style.display = "block";

                }


                /* Save data temporarily in browser */
                const newBook = {

                    title: title,
                    author: author,
                    category: category,
                    condition: condition

                };


                localStorage.setItem(
                    "lastAddedBook",
                    JSON.stringify(newBook)
                );


                /* Reset form after 1 second */
                setTimeout(function () {

                    addBookForm.reset();


                    const imagePreview =
                        document.getElementById("imagePreview");

                    const uploadContent =
                        document.getElementById("uploadContent");


                    if (imagePreview) {

                        imagePreview.style.display = "none";
                        imagePreview.src = "";

                    }


                    if (uploadContent) {

                        uploadContent.style.display = "block";

                    }


                }, 1000);


                /* Hide success message after 4 seconds */
                setTimeout(function () {

                    if (successMessage) {

                        successMessage.style.display = "none";

                    }

                }, 4000);

            }
        );

    }

});


/* ========================================
   EXCHANGE PAGE - ACCEPT / DECLINE BUTTONS
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    const acceptButtons =
        document.querySelectorAll(".accept-btn");


    acceptButtons.forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                const card =
                    this.closest(".exchange-card");


                const status =
                    card.querySelector(".status");


                if (status) {

                    status.textContent = "Accepted";

                    status.classList.remove("pending");

                    status.classList.add("completed");

                }


                this.textContent = "Accepted ✓";

                this.disabled = true;


                const declineButton =
                    card.querySelector(".decline-btn");


                if (declineButton) {

                    declineButton.style.display = "none";

                }


                alert(
                    "Exchange request accepted successfully!"
                );

            }
        );

    });


    const declineButtons =
        document.querySelectorAll(".decline-btn");


    declineButtons.forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                const card =
                    this.closest(".exchange-card");


                const confirmation =
                    confirm(
                        "Are you sure you want to decline this exchange request?"
                    );


                if (confirmation) {

                    card.style.opacity = "0";

                    card.style.transform =
                        "translateX(-20px)";


                    setTimeout(function () {

                        card.remove();

                        updatePendingCount();

                    }, 300);

                }

            }
        );

    });

});


/* ========================================
   UPDATE PENDING REQUEST COUNT
======================================== */

function updatePendingCount() {

    const remainingRequests =
        document.querySelectorAll(
            ".exchange-card"
        ).length;


    const statCards =
        document.querySelectorAll(
            ".exchange-stat-card h3"
        );


    if (statCards.length > 0) {

        statCards[0].textContent =
            remainingRequests;

    }

}


// ===============================
// SHOW / HIDE PASSWORD
// ===============================

function togglePassword(inputId, button) {
    const passwordInput = document.getElementById(inputId);

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        button.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        button.textContent = "Show";
    }
}


// ===============================
// SIGN UP FUNCTION
// ===============================

const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("signupName").value.trim();
        const email = document.getElementById("signupEmail").value.trim();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        // Check password
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // Save user temporarily in LocalStorage
        const user = {
            name: name,
            email: email,
            password: password
        };

        localStorage.setItem("bookSwapUser", JSON.stringify(user));

        alert("Account created successfully! Please login.");

        // Go to login page
        window.location.href = "login.html";
    });
}


// ===============================
// LOGIN FUNCTION
// ===============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        // Get saved user
        const savedUser = JSON.parse(
            localStorage.getItem("bookSwapUser")
        );

        // Check account exists
        if (!savedUser) {
            alert("No account found! Please create an account first.");
            window.location.href = "signup.html";
            return;
        }

        // Check login details
        if (
            email === savedUser.email &&
            password === savedUser.password
        ) {
            alert("Login successful! Welcome, " + savedUser.name + "!");

            // Save login status
            localStorage.setItem("bookSwapLoggedIn", "true");

            // Go to home page
            window.location.href = "index.html";
        } else {
            alert("Incorrect email or password!");
        }
    });
}
// Protect pages - login required
const currentPage = window.location.pathname.split("/").pop();

const protectedPages = [
    "index.html",
    "browse.html",
    "addbook.html",
    "exchange.html"
];

if (protectedPages.includes(currentPage)) {
    const isLoggedIn = localStorage.getItem("bookSwapLoggedIn");

    if (isLoggedIn !== "true") {
        window.location.href = "login.html";
    }
}

