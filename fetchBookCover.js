window.onload = function() {
    const galleryCells = document.querySelectorAll('.gallery-cell');

    galleryCells.forEach(cell => {
        const title = cell.getAttribute('data-title');
        if (title) {
            fetchBookCover(title, cell);
        }
    });
};

function fetchBookCover(title, element) {
    // Send AJAX request to PHP script
    fetch('getBookCover.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ bookTitle: title }), // Send book title as JSON
    })
    .then(response => response.json()) // Parse JSON response
    .then(data => {
        if (data.success) {
            // Update the gallery-cell with the book cover image
            element.innerHTML = `<img src="${data.coverImage}" alt="${title}" />`;
        } else {
            // Handle errors (e.g., book not found)
            element.innerHTML = `<p>Error: ${data.error}</p>`;
        }
    })
    .catch(error => {
        console.error('Error fetching book cover:', error);
        element.innerHTML = `<p>${title}.</p>`; // Show title if error occurs
    });
}
