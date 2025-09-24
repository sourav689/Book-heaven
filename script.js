// Book data
const featuredBooks = [
  {
    id: "1",
    title: "The Seven Moons of Maali Almeida",
    author: "Shehan Karunatilaka",
    price: 16.99,
    originalPrice: 24.99,
    rating: 4.5,
    reviewCount: 128,
    genre: "Fiction",
    coverImage: "https://images.unsplash.com/photo-1755188977089-3bb40306d57f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwbGl0ZXJhdHVyZSUyMGJvb2tzfGVufDF8fHx8MTc1NzQ4NDQ5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isNew: true,
    isBestseller: true,
  },
  {
    id: "2",
    title: "Tomorrow, and Tomorrow, and Tomorrow",
    author: "Gabrielle Zevin",
    price: 18.50,
    rating: 4.8,
    reviewCount: 342,
    genre: "Fiction",
    coverImage: "https://images.unsplash.com/photo-1712746438878-d4c17d43aab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmaWN0aW9uJTIwbm92ZWxzfGVufDF8fHx8MTc1NzQ5NzI1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isBestseller: true,
  },
  {
    id: "3",
    title: "Klara and the Sun",
    author: "Kazuo Ishiguro",
    price: 15.99,
    originalPrice: 19.99,
    rating: 4.3,
    reviewCount: 256,
    genre: "Fiction",
    coverImage: "https://images.unsplash.com/photo-1698954634383-eba274a1b1c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxteXN0ZXJ5JTIwdGhyaWxsZXIlMjBib29rc3xlbnwxfHx8fDE3NTc1MTUxMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isNew: true,
  },
  {
    id: "4",
    title: "The Midnight Library",
    author: "Matt Haig",
    price: 14.99,
    rating: 4.6,
    reviewCount: 189,
    genre: "Fiction",
    coverImage: "https://images.unsplash.com/photo-1631486676757-4f5ade178282?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGJvb2tzJTIwY29sb3JmdWx8ZW58MXx8fHwxNzU3NDkyMTE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "5",
    title: "Project Hail Mary",
    author: "Andy Weir",
    price: 17.99,
    rating: 4.7,
    reviewCount: 423,
    genre: "Science Fiction",
    coverImage: "https://images.unsplash.com/photo-1725869973689-425c74f79a48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwdGV4dGJvb2tzfGVufDF8fHx8MTc1NzQ5NzI1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isBestseller: true,
  },
];

const businessBooks = [
  {
    id: "6",
    title: "Atomic Habits",
    author: "James Clear",
    price: 13.99,
    originalPrice: 18.99,
    rating: 4.9,
    reviewCount: 1205,
    genre: "Self-Help",
    coverImage: "https://images.unsplash.com/photo-1559133082-d15e8502d064?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGJvb2tzJTIwc2hlbGZ8ZW58MXx8fHwxNzU3NTE1MTM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isBestseller: true,
  },
  {
    id: "7",
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    price: 12.99,
    rating: 4.4,
    reviewCount: 892,
    genre: "Business",
    coverImage: "https://images.unsplash.com/photo-1725869973689-425c74f79a48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwdGV4dGJvb2tzfGVufDF8fHx8MTc1NzQ5NzI1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "8",
    title: "The 7 Habits of Highly Effective People",
    author: "Stephen R. Covey",
    price: 15.99,
    rating: 4.6,
    reviewCount: 567,
    genre: "Self-Help",
    coverImage: "https://images.unsplash.com/photo-1698954634383-eba274a1b1c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxteXN0ZXJ5JTIwdGhyaWxsZXIlMjBib29rc3xlbnwxfHx8fDE3NTc1MTUxMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "9",
    title: "Good to Great",
    author: "Jim Collins",
    price: 14.99,
    originalPrice: 19.99,
    rating: 4.3,
    reviewCount: 234,
    genre: "Business",
    coverImage: "https://images.unsplash.com/photo-1712746438878-d4c17d43aab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmaWN0aW9uJTIwbm92ZWxzfGVufDF8fHx8MTc1NzQ5NzI1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isNew: true,
  },
];

const childrenBooks = [
  {
    id: "10",
    title: "The Very Hungry Caterpillar",
    author: "Eric Carle",
    price: 9.99,
    rating: 4.8,
    reviewCount: 345,
    genre: "Picture Books",
    coverImage: "https://images.unsplash.com/photo-1631486676757-4f5ade178282?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGJvb2tzJTIwY29sb3JmdWx8ZW58MXx8fHwxNzU3NDkyMTE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isBestseller: true,
  },
  {
    id: "11",
    title: "Where the Wild Things Are",
    author: "Maurice Sendak",
    price: 8.99,
    rating: 4.7,
    reviewCount: 267,
    genre: "Picture Books",
    coverImage: "https://images.unsplash.com/photo-1755188977089-3bb40306d57f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwbGl0ZXJhdHVyZSUyMGJvb2tzfGVufDF8fHx8MTc1NzQ4NDQ5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "12",
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    price: 12.99,
    originalPrice: 15.99,
    rating: 4.9,
    reviewCount: 1876,
    genre: "Fantasy",
    coverImage: "https://images.unsplash.com/photo-1698954634383-eba274a1b1c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxteXN0ZXJ5JTIwdGhyaWxsZXIlMjBib29rc3xlbnwxfHx8fDE3NTc1MTUxMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isBestseller: true,
  },
  {
    id: "13",
    title: "Charlotte's Web",
    author: "E.B. White",
    price: 10.99,
    rating: 4.6,
    reviewCount: 432,
    genre: "Children's Fiction",
    coverImage: "https://images.unsplash.com/photo-1712746438878-d4c17d43aab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmaWN0aW9uJTIwbm92ZWxzfGVufDF8fHx8MTc1NzQ5NzI1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

// Create star rating HTML
function createStarRating(rating, reviewCount) {
  let starsHtml = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      starsHtml += `
        <svg class="star star-filled" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
        </svg>
      `;
    } else {
      starsHtml += `
        <svg class="star star-empty" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
        </svg>
      `;
    }
  }
  return `
    <div class="stars">
      ${starsHtml}
    </div>
    <span class="rating-text">${rating} (${reviewCount})</span>
  `;
}

// Create book card HTML
function createBookCard(book) {
  const badgesHtml = [];
  if (book.isNew) {
    badgesHtml.push('<span class="badge badge-new">New</span>');
  }
  if (book.isBestseller) {
    badgesHtml.push('<span class="badge badge-bestseller">Bestseller</span>');
  }

  const originalPriceHtml = book.originalPrice 
    ? `<span class="price-original">$${book.originalPrice.toFixed(2)}</span>`
    : '';

  return `
    <div class="book-card" data-book-id="${book.id}">
      <div class="book-cover-container">
        <img src="${book.coverImage}" alt="${book.title}" class="book-card-cover">
        
        <div class="book-badges">
          ${badgesHtml.join('')}
        </div>

        <button class="wishlist-btn" aria-label="Add to wishlist">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>

        <div class="quick-add">
          <button class="btn btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4m-2.4-2h.01M7 13L5.4 7H4a1 1 0 01-1-1V5a1 1 0 011-1h1M7 13v6a2 2 0 002 2h8a2 2 0 002-2V9a2 2 0 00-2-2H9a2 2 0 00-2 2z"/>
            </svg>
            Add to Cart
          </button>
        </div>
      </div>

      <div class="book-info">
        <p class="book-genre">${book.genre}</p>
        <h3 class="book-title">${book.title}</h3>
        <p class="book-author">by ${book.author}</p>
        
        <div class="book-rating">
          ${createStarRating(book.rating, book.reviewCount)}
        </div>

        <div class="book-price">
          <span class="price-current">$${book.price.toFixed(2)}</span>
          ${originalPriceHtml}
        </div>
      </div>
    </div>
  `;
}

// Render books in a grid
function renderBooks(books, containerId) {
  const container = document.getElementById(containerId);
  if (container) {
    container.innerHTML = books.map(book => createBookCard(book)).join('');
  }
}

// Initialize the page
function init() {
  renderBooks(featuredBooks, 'featured-books');
  renderBooks(businessBooks, 'business-books');
  renderBooks(childrenBooks, 'children-books');
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
  init();

  // Add to cart functionality
  document.addEventListener('click', function(e) {
    if (e.target.closest('.btn-primary') && e.target.closest('.quick-add')) {
      e.preventDefault();
      const bookCard = e.target.closest('.book-card');
      const bookId = bookCard.getAttribute('data-book-id');
      console.log('Adding book to cart:', bookId);
      
      // Visual feedback
      const button = e.target.closest('.btn-primary');
      const originalText = button.innerHTML;
      button.innerHTML = '✓ Added!';
      button.style.backgroundColor = '#22c55e';
      
      setTimeout(() => {
        button.innerHTML = originalText;
        button.style.backgroundColor = '';
      }, 1500);
    }
  });

  // Wishlist functionality
  document.addEventListener('click', function(e) {
    if (e.target.closest('.wishlist-btn')) {
      e.preventDefault();
      const button = e.target.closest('.wishlist-btn');
      const bookCard = button.closest('.book-card');
      const bookId = bookCard.getAttribute('data-book-id');
      console.log('Adding book to wishlist:', bookId);
      
      // Visual feedback
      button.style.color = '#dc2626';
      setTimeout(() => {
        button.style.color = '';
      }, 1000);
    }
  });

  // Search functionality (basic)
  const searchInputs = document.querySelectorAll('.search-input');
  searchInputs.forEach(input => {
    input.addEventListener('input', function(e) {
      const query = e.target.value.toLowerCase();
      console.log('Searching for:', query);
      // Here you would implement actual search functionality
    });
  });

  // Newsletter form
  const newsletterBtn = document.querySelector('.newsletter-btn');
  const newsletterInput = document.querySelector('.newsletter-input');
  
  if (newsletterBtn && newsletterInput) {
    newsletterBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const email = newsletterInput.value;
      if (email) {
        console.log('Newsletter signup:', email);
        
        // Visual feedback
        const originalText = newsletterBtn.innerHTML;
        newsletterBtn.innerHTML = '✓ Subscribed!';
        newsletterBtn.style.backgroundColor = '#22c55e';
        newsletterInput.value = '';
        
        setTimeout(() => {
          newsletterBtn.innerHTML = originalText;
          newsletterBtn.style.backgroundColor = '';
        }, 2000);
      }
    });
  }

  // Mobile menu toggle (basic implementation)
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
      console.log('Mobile menu clicked');
      // Here you would implement mobile menu functionality
    });
  }
});

// Image loading with fallback
document.addEventListener('DOMContentLoaded', function() {
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('error', function() {
      console.log('Image failed to load:', this.src);
      // You could set a fallback image here
      // this.src = 'path/to/fallback-image.jpg';
    });
  });
});