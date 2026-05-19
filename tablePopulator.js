document.addEventListener("DOMContentLoaded", () => {
    const tableHeaders = document.querySelectorAll("th[data-column]");
    const tableBody = document.getElementById("table-body");
    const searchInput = document.querySelector('.search-bar input'); // Reference to the search input field
    const borrowButton = document.querySelector('.borrow-btn'); // Reference to the Borrowed button

    // Function to populate the table dynamically
    function populateTable(data) {
        const tableBody = document.getElementById("table-body"); 
        tableBody.innerHTML = ''; // Clear the current table content before adding new rows
    
        // Create and insert new rows into the table
        data.forEach(row => {
            const tr = document.createElement("tr");
    
            tr.innerHTML = `
                <td>${row.ID}</td>
                <td>${row.Title}</td>
                <td>${row.Genre}</td>
                <td>${row.Publisher}</td>
                <td>${row.Author}</td>
                <td>${row.Status}</td>
                <td><button class="arrow-btn" data-id="${row.ID}"><span>➠</span></button></td>
            `;
    
            tableBody.appendChild(tr); // Append the row to the table body
        });
    
        // Cleanup and reattach event listeners
        const arrowButtons = document.querySelectorAll('.arrow-btn');
        arrowButtons.forEach(button => {
            button.replaceWith(button.cloneNode(true)); // Remove old listeners by cloning
        });
    
        // Re-query the updated buttons and add event listeners
        const newArrowButtons = document.querySelectorAll('.arrow-btn');
        newArrowButtons.forEach(button => {
            button.addEventListener('click', function () {
                const bookId = this.getAttribute('data-id'); // Get the book ID from the button
                console.log("Book id selected", bookId); // Log the bookId
                displayBookDetails(bookId); // Pass the bookId to displayBookDetails
            });
        });
    }
    

    function displayBookDetails(bookId) {
        // Send the bookId to the PHP backend
        fetch(`fetchBook.php?bookId=${bookId}`)
            .then(response => response.json())
            .then(data => {
                console.log("Fetched book data:", data);  // Log the fetched data
    
                if (data) {
                    // Populate the details container with the book data
                    const inputs = document.querySelectorAll('.details-container input');
                    inputs.forEach(input => {
                        const name = input.getAttribute('name');
                        if (data[name] !== undefined) {
                            input.value = data[name];
                        } else {
                            console.log(`Skipping input: ${name}, data not found`);  // Log if data for input is missing
                        }
                    });
    
                    // Set the book picture URL
                    const picContainer = document.querySelector('.pic-container');
                    if (picContainer) {
                        picContainer.innerHTML = `<img src="${data.Book_Pic}" alt="Book Cover">`;
                    }
                } else {
                    alert('Book details not found!');
                }
            })
            .catch(error => console.error('Error fetching book details:', error));
    }
    
    

    let isFetching = false; // Use this flag to prevent simultaneous fetches

    function fetchTableData(searchQuery = '', statusFilter = '') {
        if (isFetching) return; // Exit if another fetch is ongoing
    
        isFetching = true; // Set fetching to true
        const url = new URL('getTable.php', window.location.href); 
    
        if (searchQuery) {
            url.searchParams.append('search', searchQuery); 
        }
        if (statusFilter) {
            url.searchParams.append('status', statusFilter); 
        }
    
        fetch(url)
            .then(response => response.json())
            .then(data => {
                populateTable(data); // Populate table with the fetched data
            })
            .catch(error => {
                console.error("Error fetching table data:", error);
            })
            .finally(() => {
                isFetching = false; // Reset flag after fetching is complete
            });
    }
    
  
    // Initial population of the table
    fetchTableData();
    
    // Function to sort data
    function sortTable(column, order) {
        const rows = Array.from(tableBody.querySelectorAll("tr"));
        rows.sort((a, b) => {
            const cellA = a.querySelector(`td:nth-child(${column})`).innerText;
            const cellB = b.querySelector(`td:nth-child(${column})`).innerText;

            if (cellA < cellB) return order === "asc" ? -1 : 1;
            if (cellA > cellB) return order === "asc" ? 1 : -1;
            return 0;
        });

        tableBody.innerHTML = "";
        rows.forEach((row) => tableBody.appendChild(row));
    }
    window.fetchTableData = fetchTableData;
    // Add event listeners to headers
    tableHeaders.forEach((header, index) => {
        header.addEventListener("click", () => {
            const order = header.getAttribute("data-order") || "asc";
            sortTable(index + 1, order);

            // Toggle sort order for the next click
            header.setAttribute("data-order", order === "asc" ? "desc" : "asc");
        });
    });

    // Handle row selection
    let selectedRow = null;

    tableBody.addEventListener("click", (e) => {
        const row = e.target.closest("tr");

        if (!row) return; // Ignore if the clicked target is not a row

        // If a row is already selected, remove the selected class
        if (selectedRow) {
            selectedRow.classList.remove("selected");
        }

        // Add the selected class to the clicked row
        row.classList.add("selected");

        // Update the selectedRow variable to the newly selected row
        selectedRow = row;
    });

    // Handle search input event
    searchInput.addEventListener("input", () => {
        const searchQuery = searchInput.value.trim(); // Get the search value
        fetchTableData(searchQuery); // Fetch filtered data based on search
    });

    // Handle Borrowed button click event
    borrowButton.addEventListener("click", () => {
        fetchTableData('', 'Checked Out'); // Fetch books that are "Checked Out"
    });
});
