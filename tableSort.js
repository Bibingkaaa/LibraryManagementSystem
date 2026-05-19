document.addEventListener('DOMContentLoaded', function () {
    const tableHeaders = document.querySelectorAll('.orders-table thead th');
    let lastSortedColumn = null;  // Keep track of the last sorted column

    tableHeaders.forEach(function (header, index) {
        header.addEventListener('click', function () {
            // Toggle sorting state on the clicked column
            let currentSortDirection = header.classList.contains('sorted-asc') ? 'asc' : (header.classList.contains('sorted-desc') ? 'desc' : null);

            // Reset the last sorted column if it's different
            if (lastSortedColumn !== header) {
                if (lastSortedColumn) {
                    lastSortedColumn.classList.remove('sorted-asc', 'sorted-desc');
                }
                lastSortedColumn = header;
            }

            // Toggle the sort direction
            if (currentSortDirection === 'asc') {
                header.classList.remove('sorted-asc');
                header.classList.add('sorted-desc');
            } else {
                header.classList.remove('sorted-desc');
                header.classList.add('sorted-asc');
            }

            // Here you could trigger the actual sorting functionality (e.g., sort the table by column index).
            console.log(`Sorting by column ${index + 1} in ${currentSortDirection === 'asc' ? 'descending' : 'ascending'} order`);
        });
    });
});
