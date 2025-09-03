// ===== JAVASCRIPT CODE =====

// Sample book data
const books = [
    {
        title: "The Days",
        author: "Taha Hussein",
        year: 1929,
        description: "An autobiographical novel telling the story of the struggle of the writer Taha Hussein from childhood until he became one of the icons of Arabic literature.",
        category: "Academic",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        status: "read",
        views: 1243
    },
    {
        title: "Physics Rules",
        author: "Stephen Hawking",
        year: 2010,
        description: "A scientific book that explains the basics of modern physics in a simplified way suitable for the non-specialized reader.",
        category: "Academic",
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        status: "new",
        views: 876
    },
    {
        title: "History of Civilizations",
        author: "William Durant",
        year: 1935,
        description: "A massive encyclopedic work covering the history of human civilizations from the dawn of history to the modern era.",
        category: "Non-Fiction",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        status: "read",
        views: 954
    },
    {
        title: "Thus Spoke Zarathustra",
        author: "Friedrich Nietzsche",
        year: 1883,
        description: "A philosophical work that presents Nietzsche's ideas about the superior man and the will to power through symbolic tales.",
        category: "Philosophy",
        image: "https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        status: "new",
        views: 1120
    },
    {
        title: "One Thousand and One Nights",
        author: "Anonymous",
        year: 1400,
        description: "A collection of folk tales revolving around King Shahryar and Queen Scheherazade, compiled during the Islamic Golden Age.",
        category: "Fiction",
        image: "https://images.unsplash.com/photo-1568667256549-094345857637?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        status: "read",
        views: 1567
    },
    {
        title: "Chaos Theory",
        author: "James Gleick",
        year: 1987,
        description: "A popular science book explaining chaos theory and its impact on our understanding of complex systems in nature.",
        category: "Academic",
        image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        status: "new",
        views: 723
    },
    {
        title: "The Republic",
        author: "Plato",
        year: -380,
        description: "A Socratic dialogue, written by Plato around 380 BC, concerning justice, the order and character of the just city-state, and the just man.",
        category: "Philosophy",
        image: "https://images.unsplash.com/photo-1603162109209-4d12f1ebced1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        status: "read",
        views: 1890
    },
    {
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        year: 1988,
        description: "A popular-science book on cosmology by British physicist Stephen Hawking. It became a bestseller and sold more than 25 million copies.",
        category: "Academic",
        image: "https://images.unsplash.com/photo-1539667547529-84b2b9d3b9e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        status: "new",
        views: 2450
    }
];

// DOM elements
const booksContainer = document.getElementById('books-container');
const categoryButtons = document.querySelectorAll('.category-btn');
const addBookForm = document.getElementById('add-book-form');
const booksCountElement = document.getElementById('books-count');
const categoriesCountElement = document.getElementById('categories-count');
const totalViewsElement = document.getElementById('total-views');
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

// Initialize library
document.addEventListener('DOMContentLoaded', () => {
    displayBooks();
    updateStats();
    setupEventListeners();
});

// Display books based on category
function displayBooks(category = 'all') {
    booksContainer.innerHTML = '';
    
    const filteredBooks = category === 'all' 
        ? books 
        : books.filter(book => book.category === category);
    
    // Update books count
    booksCountElement.textContent = filteredBooks.length;
    
    if (filteredBooks.length === 0) {
        booksContainer.innerHTML = `
            <div class="no-books">
                <i class="fas fa-book-open"></i>
                <h3>No books found in this category</h3>
                <p>Try selecting a different category or add a new book</p>
            </div>
        `;
        return;
    }
    
    filteredBooks.forEach((book, index) => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card fade-in';
        bookCard.style.animationDelay = `${index * 0.1}s`;
        
        bookCard.innerHTML = `
            <div class="book-image">
                <img src="${book.image}" alt="${book.title}">
                <div class="book-status">${book.status === 'read' ? 'Read' : 'New'}</div>
                <div class="view-count">
                    <i class="fas fa-eye"></i> ${book.views}
                </div>
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author"><i class="fas fa-user"></i> ${book.author}</p>
                <p class="book-year"><i class="fas fa-calendar"></i> ${book.year}</p>
                <p class="book-description">${book.description}</p>
                <div class="book-actions">
                    <button class="btn btn-primary">
                        <i class="fas fa-book-open"></i> Read Now
                    </button>
                    <button class="btn btn-danger delete-btn" data-title="${book.title}">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        `;
        
        booksContainer.appendChild(bookCard);
    });
    
    // Add event listeners to delete buttons
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const title = e.target.closest('.delete-btn').dataset.title;
            deleteBook(title);
        });
    });
}

// Add a new book
function addBook(event) {
    event.preventDefault();
    
    const newBook = {
        title: document.getElementById('book-title').value,
        author: document.getElementById('book-author').value,
        year: parseInt(document.getElementById('book-year').value),
        description: document.getElementById('book-description').value,
        category: document.getElementById('book-category').value,
        image: document.getElementById('book-image').value,
        status: document.getElementById('book-status').value,
        views: 0
    };
    
    books.push(newBook);
    displayBooks();
    updateStats();
    addBookForm.reset();
    
    // Show success message and redirect to library page
    alert('Book added successfully!');
    
    // Switch to library page
    navLinks.forEach(navLink => navLink.classList.remove('active'));
    document.querySelector('[data-page="library-page"]').classList.add('active');
    
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById('library-page').classList.add('active');
}

// Delete a book
function deleteBook(title) {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
        const index = books.findIndex(book => book.title === title);
        if (index !== -1) {
            books.splice(index, 1);
            displayBooks();
            updateStats();
        }
    }
}

// Update statistics
function updateStats() {
    // Count unique categories
    const categories = new Set(books.map(book => book.category));
    categoriesCountElement.textContent = categories.size;
    
    // Calculate total views
    const totalViews = books.reduce((sum, book) => sum + book.views, 0);
    totalViewsElement.textContent = totalViews.toLocaleString();
}

// Set up event listeners
function setupEventListeners() {
    // Category filter buttons
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const category = button.getAttribute('data-category');
            displayBooks(category);
            
            // Increase category views
            increaseCategoryViews(category);
        });
    });
    
    // Add book form submission
    addBookForm.addEventListener('submit', addBook);
    
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page');
            
            // Update active navigation link
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            link.classList.add('active');
            
            // Show selected page
            pages.forEach(page => page.classList.remove('active'));
            document.getElementById(pageId).classList.add('active');
        });
    });
}

// Increase category views (for tracking)
function increaseCategoryViews(category) {
    // This would typically connect to a backend
    console.log(`Category ${category} was viewed`);
}