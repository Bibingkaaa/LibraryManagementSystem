<?php
header('Content-Type: application/json');

include 'database.php';

try {
    // Get the incoming data
    $input = json_decode(file_get_contents('php://input'), true);

    if (!$input) {
        echo json_encode(["error" => "Invalid JSON input"]);
        exit;
    }

    // Sanitize and prepare data
    $bookCoverPath = $conn->real_escape_string($input['bookCoverPath'] ?? '');
    $title = $conn->real_escape_string($input['title'] ?? '');
    $author = $conn->real_escape_string($input['author'] ?? '');
    $genre = $conn->real_escape_string($input['genre'] ?? '');
    $publisher = $conn->real_escape_string($input['publisher'] ?? '');
    $publicationDate = $conn->real_escape_string($input['publicationDate'] ?? '');
    $language = $conn->real_escape_string($input['language'] ?? '');
    $numPages = (int)($input['numPages'] ?? 0);
    $edition = $conn->real_escape_string($input['edition'] ?? '');

    // Insert the data into the database
    $sql = "INSERT INTO books (Title, Author, Genre, Publisher, Publish_Date, Language, Number_of_Pages, Edition, Book_Pic, Status)
            VALUES ('$title', '$author', '$genre', '$publisher', '$publicationDate', '$language', '$numPages', '$edition', '$bookCoverPath', 'Available')";

    if ($conn->query($sql) === TRUE) {
        echo json_encode(["success" => true, "message" => "Book added successfully"]);
    } else {
        echo json_encode(["error" => "Database error: " . $conn->error]);
    }
} catch (Exception $e) {
    echo json_encode(["error" => "Unexpected error: " . $e->getMessage()]);
}

// Close connection
$conn->close();
?>
