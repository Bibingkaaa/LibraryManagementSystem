<?php
// Include your database connection here
include 'database.php';

header('Content-Type: application/json');

// Get the data sent from JavaScript
$data = json_decode(file_get_contents('php://input'), true);
$bookId = isset($data['bookId']) ? $data['bookId'] : null;

if ($bookId) {
    // Prepare and execute the update query to set status to 'Available'
    $query = "UPDATE books SET status = 'Available' WHERE ID = ? AND status = 'Checked Out'"; // Ensure the book is currently checked out

    if ($stmt = $conn->prepare($query)) {
        $stmt->bind_param('i', $bookId);
        
        if ($stmt->execute()) {
            echo json_encode(['success' => true]);
        } else {
            echo json_encode(['success' => false, 'error' => 'Failed to update status']);
        }

        $stmt->close();
    } else {
        echo json_encode(['success' => false, 'error' => 'Database query error']);
    }
} else {
    echo json_encode(['success' => false, 'error' => 'Book ID is required']);
}

$conn->close();
?>
