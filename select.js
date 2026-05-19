document.addEventListener('DOMContentLoaded', function () {
    const removeButton = document.getElementById('remove-book-btn'); // Assuming you have a button for removing
    const returnButton = document.getElementById('return-book-btn'); // Button for returning book
    const borrowButton = document.getElementById('borrow-book-btn');

    removeButton.addEventListener('click', function () {
        const selectedRow = document.querySelector('#table-body .selected');
        if (!selectedRow) {
            alert('Please select a row to remove.');
            return;
        }

        const bookId = selectedRow.children[0].innerText; // Assuming the first column contains the book ID
        
        // Ask for confirmation before removing the book
        if (confirm('Are you sure you want to delete this book?')) {
            // Send the book ID to remove.php
            fetch('remove.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ bookId: bookId }),
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    console.log('Book removed successfully');
                    selectedRow.remove(); // Remove the row from the table
                } else {
                    alert('Error removing book: ' + data.error);
                }
            })
            .catch(error => console.error('Error:', error));
        }
    });

    returnButton.addEventListener('click', function () {
        const selectedRow = document.querySelector('#table-body .selected');
        if (!selectedRow) {
            alert('Please select a row to return.');
            return;
        }

        const bookId = selectedRow.children[0].innerText; // Assuming the first column contains the book ID
        const bookStatus = selectedRow.children[5].innerText; // Assuming the 4th column contains the status ("Checked Out" or "Available")
        
        // Check if the book is already available
        if (bookStatus !== "Checked Out") {
            alert('This book is not checked out.');
            return;
        }

        // Confirm return action
        if (confirm('Are you sure you want to return this book?')) {
            fetch('return.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ bookId: bookId }),
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    console.log('Book returned successfully');
                    selectedRow.children[5].innerText = 'Available'; // Update status in table
                } else {
                    alert('Error returning book: ' + data.error);
                }
            })
            .catch(error => console.error('Error:', error));
        }
    });

    // Event listener for borrowing a book
    borrowButton.addEventListener('click', function () {
        const selectedRow = document.querySelector('#table-body .selected');
        if (!selectedRow) {
            alert('Please select a row to borrow.');
            return;
        }

        const bookId = selectedRow.children[0].innerText; // Assuming the first column contains the book ID
        const bookStatus = selectedRow.children[5].innerText; // Assuming the 4th column contains the status ("Checked Out" or "Available")
        
        // Check if the book is already checked out
        if (bookStatus !== "Available") {
            alert('This book is already checked out.');
            return;
        }

        // Confirm borrow action
        if (confirm('Are you sure you want to borrow this book?')) {
            fetch('borrow.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ bookId: bookId }),
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    console.log('Book borrowed successfully');
                    selectedRow.children[5].innerText = 'Checked Out'; // Update status in table
                } else {
                    alert('Error borrowing book: ' + data.error);
                }
            })
            .catch(error => console.error('Error:', error));
        }
    });
});
