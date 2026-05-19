// Attach event listeners to Flickity buttons
document.addEventListener('DOMContentLoaded', () => {
    // Get all gallery-cell buttons
    const buttons = document.querySelectorAll('.gallery-cell');

    // Add click event listeners
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const bookTitle = button.getAttribute('data-title');

            if (bookTitle) {
                // Call the function to fetch book details based on the title
                console.log(`Loading details for: ${bookTitle}`);
                fetchBookDetailsByTitle(bookTitle);
            } else {
                console.error("Button is missing a data-title attribute.");
            }
        });
    });
});

// Function to fetch book details using the title
function fetchBookDetailsByTitle(title) {
    fetch(`bookloader.php?title=${encodeURIComponent(title)}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch book details");
            }
            return response.json();
        })
        .then(data => {
            // Populate the details in the right-wrapper
            document.querySelector("input[name='ID']").value = data.ID;
            document.querySelector("input[name='Title']").value = data.Title;
            document.querySelector("input[name='Author']").value = data.Author;
            document.querySelector("input[name='Genre']").value = data.Genre;
            document.querySelector("input[name='Publisher']").value = data.Publisher;
            document.querySelector("input[name='Publish_Date']").value = data.Publish_Date;
            document.querySelector("input[name='Language']").value = data.Language;
            document.querySelector("input[name='Number_of_Pages']").value = data.Number_of_Pages;
            document.querySelector("input[name='Edition']").value = data.Edition;

            // Set the book picture
            const picContainer = document.querySelector(".pic-container");
            picContainer.innerHTML = `<img src="${data.Book_Pic}" alt="${data.Title} Cover" style="max-width: 100%; max-height: 100%;">`;
        })
        .catch(error => {
            console.error("Error loading book details:", error);
        });
}
