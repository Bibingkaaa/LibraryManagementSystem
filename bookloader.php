<?php
// Database connection parameters
$host = 'localhost';
$db = 'book';
$user = 'root';
$password = '';

// Establish a database connection
try {
    $pdo = new PDO("mysql:host=$host;dbname=$db", $user, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
    exit;
}

// Check if 'title' is passed as a GET parameter
if (!isset($_GET['title']) || empty($_GET['title'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid book title']);
    exit;
}

$title = $_GET['title'];

try {
    // Query to fetch book details by title
    $query = "SELECT * FROM books WHERE Title = :title";
    $stmt = $pdo->prepare($query);
    $stmt->bindParam(':title', $title, PDO::PARAM_STR);
    $stmt->execute();

    // Fetch the book details
    $book = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$book) {
        http_response_code(404);
        echo json_encode(['error' => 'Book not found']);
        exit;
    }

    // Return book details as JSON
    echo json_encode($book);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Query failed: ' . $e->getMessage()]);
    exit;
}
