<?php
// fetchBookDetails.php

// Database connection
$host = 'localhost';
$dbname = 'book';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Get the book ID from the query parameter
    if (isset($_GET['bookId'])) {
        $bookId = $_GET['bookId'];

        // Prepare the query to get book details
        $stmt = $pdo->prepare("SELECT * FROM books WHERE ID = :id");
        $stmt->bindParam(':id', $bookId, PDO::PARAM_INT);
        $stmt->execute();

        // Fetch the result
        $book = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($book) {
            // Return the book details as JSON
            echo json_encode($book);
        } else {
            echo json_encode(null); // No book found with the given ID
        }
    } else {
        echo json_encode(null); // No book ID provided
    }
} catch (PDOException $e) {
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}
?>
