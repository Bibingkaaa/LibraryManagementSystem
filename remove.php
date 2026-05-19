<?php
// Include your database connection here
include 'database.php';

header('Content-Type: application/json');

// Get the data sent from JavaScript
$data = json_decode(file_get_contents('php://input'), true);
$bookId = isset($data['bookId']) ? $data['bookId'] : null;

if ($bookId) {
    // Prepare and execute the delete query
    $query = "DELETE FROM books WHERE ID = ?";
    
    if ($stmt = $conn->prepare($query)) {
        $stmt->bind_param('i', $bookId);
        
        if ($stmt->execute()) {
            // Return success response
            echo json_encode(['success' => true]);
        } else {
            // Return error response
            echo json_encode(['success' => false, 'error' => 'Failed to delete book']);
        }
        
        $stmt->close();
    } else {
        // Return error response if query preparation fails
        echo json_encode(['success' => false, 'error' => 'Database query error']);
    }
} else {
    // Return error response if bookId is not provided
    echo json_encode(['success' => false, 'error' => 'Book ID is required']);
}

$conn->close();
?>
