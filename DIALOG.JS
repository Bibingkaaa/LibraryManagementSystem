document.addEventListener('DOMContentLoaded', function () {
    // Function to show the Add dialog
    function showAddDialog(dialogId) {
        const dialog = document.getElementById(dialogId);
        const closeDialogButton = dialog.querySelector('.close-dialog');
        const confirmButton = dialog.querySelector('button[type="button"]');
        
        resetDialogFields(dialog);
        // Show the dialog
        dialog.showModal();
    
        // Close the dialog when the close button is clicked
        closeDialogButton.addEventListener('click', function () {
            dialog.close();
        }, { once: true });
    
        // Collect data and send to the backend when the "Confirm" button is clicked
        confirmButton.addEventListener('click', function () {
       
            const bookCoverPath = dialog.querySelector('input[name="bookCoverPath"]').value;
            const title = dialog.querySelector('input[name="Title"]').value;
            const author = dialog.querySelector('input[name="Author"]').value;
            const genre = dialog.querySelector('select[name="Genre"]').value;
            const publisher = dialog.querySelector('input[name="Publisher"]').value;
            const publicationDate = dialog.querySelector('input[name="PublicationDate"]').value;
            const language = dialog.querySelector('select[name="Language"]').value;
            const numPages = dialog.querySelector('input[name="NumPages"]').value;
            const edition = dialog.querySelector('select[name="Edition"]').value;
    
            // Validate required fields
            if (!bookCoverPath || !title || !author || !genre || !publisher || !publicationDate || !language || !numPages || !edition) {
                alert('Please complete all required fields before adding the book.');
                dialog.close();
                return;
            }
            if (numPages && parseInt(numPages) > 500) {
                alert('Number of pages cannot exceed 500.');
                dialog.close();
                return;
            }
            
            // Validate publication date (should not exceed current date)
            const currentDate = new Date();
            const publicationDateObj = new Date(publicationDate);
            if (publicationDateObj > currentDate) {
                alert('Publication date cannot be in the future.');
                dialog.close();
                return;
            }
            // If validation passes, proceed with adding the book
            const bookData = {
                bookCoverPath: bookCoverPath,
                title: title,
                author: author,
                genre: genre,
                publisher: publisher,
                publicationDate: publicationDate,
                language: language,
                numPages: numPages,
                edition: edition,
            };
        
            fetch('add.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(bookData),
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    console.log("Book added successfully:", data);
                    dialog.close(); // Close the dialog after adding the book
        
                    // Call fetchTableData to refresh the table once after the new book is added
                    fetchTableData(); // Refresh the table after adding the book
                } else {
                    console.error("Error adding book:", data.error);
                }
            })
            .catch(error => console.error('Error:', error));
        }
        ,{ once: true });
    }
    

    function resetDialogFields(dialog) {
        const inputs = dialog.querySelectorAll('input');
        const selects = dialog.querySelectorAll('select');
    
        inputs.forEach(input => {
            input.value = ''; // Clear input values
        });
    
        selects.forEach(select => {
            select.selectedIndex = 0; // Reset dropdowns to the first option
        });
    }

    function populateEditDialog(data) {
        const dialog = document.getElementById('Book-details-dialog');
        dialog.querySelector('input[name="Title"]').value = data.Title;
        dialog.querySelector('input[name="Author"]').value = data.Author;
        dialog.querySelector('select[name="Genre"]').value = data.Genre;
        dialog.querySelector('input[name="Publisher"]').value = data.Publisher;
        dialog.querySelector('input[name="PublicationDate"]').value = data.Publish_Date;
        dialog.querySelector('select[name="Language"]').value = data.Language;
        dialog.querySelector('input[name="NumPages"]').value = data.Number_of_Pages;
        dialog.querySelector('select[name="Edition"]').value = data.Edition;
        dialog.querySelector('input[name="bookCoverPath"]').value = data.Book_Pic;
    }
    
    function showEditDialog(dialogId) {
        const selectedRow = document.querySelector('#table-body .selected');
        if (!selectedRow) {
            alert('Please select a row to edit.');
            return;
        }
    
        // Extract the book ID from the selected row
        const bookId = selectedRow.children[0].innerText;
        
        // Fetch book details from the server using the book ID
        fetch(`fetchBook.php?bookId=${bookId}`)
            .then(response => response.json())
            .then(data => {
                if (data) {
                    console.log("Populating edit dialog with:", data);
                    // Populate the dialog with the book data
                    populateEditDialog(data);
    
                    // Show the dialog
                    const dialog = document.getElementById(dialogId);
                    dialog.showModal();
    
                    const closeDialogButton = dialog.querySelector('.close-dialog');
                    const confirmButton = dialog.querySelector('button[type="button"]');
    
                    // Close the dialog when the close button is clicked
                    closeDialogButton.addEventListener('click', function () {
                        dialog.close();
                    }, { once: true });
    
                    // Handle the update when Confirm is clicked
                    confirmButton.addEventListener('click', function () {
                        const title = dialog.querySelector('input[name="Title"]').value;
                        const author = dialog.querySelector('input[name="Author"]').value;
                        const genre = dialog.querySelector('select[name="Genre"]').value;
                        const publisher = dialog.querySelector('input[name="Publisher"]').value;
                        const publicationDate = dialog.querySelector('input[name="PublicationDate"]').value;
                        const language = dialog.querySelector('select[name="Language"]').value;
                        const numPages = dialog.querySelector('input[name="NumPages"]').value;
                        const edition = dialog.querySelector('select[name="Edition"]').value;
                        const bookCoverPath = dialog.querySelector('input[name="bookCoverPath"]').value;
    
                        // Validate required fields
                        if (!title || !author || !genre || !publisher || !publicationDate || !language || !numPages || !edition || !bookCoverPath) {
                            alert('Please complete all required fields before updating the book.');
                            return;
                        }
                        if (numPages && parseInt(numPages) > 500) {
                            alert('Number of pages cannot exceed 500.');
                            dialog.close();
                            return;
                        }
                        
                        // Validate publication date (should not exceed current date)
                        const currentDate = new Date();
                        const publicationDateObj = new Date(publicationDate);
                        if (publicationDateObj > currentDate) {
                            alert('Publication date cannot be in the future.');
                            dialog.close();
                            return;
                        }
                        // If validation passes, proceed with updating the book
                        const updatedData = {
                            ID: bookId,  // Include book ID for update
                            Title: title,
                            Author: author,
                            Genre: genre,
                            Publisher: publisher,
                            PublicationDate: publicationDate,
                            Language: language,
                            NumPages: numPages,
                            Edition: edition,
                            Book_Pic: bookCoverPath,
                        };
    
                        console.log("Updating with data:", updatedData);
    
                        // Send updated data to the server
                        fetch('edit.php', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify(updatedData),
                        })
                        .then(response => response.json())
                        .then(data => {
                            if (data.success) {
                                console.log("Book updated successfully:", data);
                                dialog.close();
                                fetchTableData(); // Refresh the table after editing
                            } else {
                               alert(data.error);
                            }
                        })
                        .catch(error => console.error('Error:', error));
                    }, { once: true });
                } else {
                    console.error("No data found for book ID:", bookId);
                }
            })
            .catch(error => console.error('Error fetching book details:', error));
    }
    

    // Attach click event listeners to table rows
    const tableBody = document.getElementById('table-body');
    tableBody.addEventListener('click', function (e) {
        const row = e.target.closest('tr');
        if (!row) return;

        // Remove 'selected' class from all rows
        document.querySelectorAll('#table-body tr').forEach(r => r.classList.remove('selected'));

        // Add 'selected' class to the clicked row
        row.classList.add('selected');
    });

    // Expose the specific functions to the global window object
    window.showAddDialog = showAddDialog;
    window.showEditDialog = showEditDialog;
});
