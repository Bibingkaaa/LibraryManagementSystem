<?php
header('Content-Type: application/json');
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Database connection
$servername = "localhost";
$username = "root";
$password = ""; // Your database password
$dbname = "book";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    echo json_encode(["success" => false, "error" => "Database connection failed."]);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

// Validate the input data
if (!isset($data['bookTitle'])) {
    echo json_encode(["success" => false, "error" => "No book title provided."]);
    exit;
}

$title = $conn->real_escape_string($data['bookTitle']);

// Query for the book cover image
$query = "SELECT Book_Pic FROM books WHERE Title = '$title'";
$result = $conn->query($query);

if ($result && $result->num_rows > 0) {
    $row = $result->fetch_assoc();
    echo json_encode(["success" => true, "coverImage" => $row['Book_Pic']]);
} else {
    echo json_encode(["success" => false, "error" => "Book not found."]);
}

$conn->close();
?>
