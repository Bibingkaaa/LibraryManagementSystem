<?php
// edit.php

// Database connection
$host = 'localhost';
$dbname = 'book';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Get the posted data
    $data = json_decode(file_get_contents('php://input'), true);

    // Check if all required data is available
    if (isset($data['ID'])) {
        // Prepare the update query
        $stmt = $pdo->prepare("
            UPDATE books SET 
                Title = :Title,
                Author = :Author,
                Genre = :Genre,
                Publisher = :Publisher,
                Publish_Date = :PublicationDate,
                Language = :Language,
                Number_of_Pages = :NumPages,
                Edition = :Edition,
                Book_Pic = :Book_Pic
            WHERE ID = :ID
        ");

        // Bind the parameters
        $stmt->bindParam(':Title', $data['Title']);
        $stmt->bindParam(':Author', $data['Author']);
        $stmt->bindParam(':Genre', $data['Genre']);
        $stmt->bindParam(':Publisher', $data['Publisher']);
        $stmt->bindParam(':PublicationDate', $data['PublicationDate']);
        $stmt->bindParam(':Language', $data['Language']);
        $stmt->bindParam(':NumPages', $data['NumPages']);
        $stmt->bindParam(':Edition', $data['Edition']);
        $stmt->bindParam(':Book_Pic', $data['Book_Pic']);
        $stmt->bindParam(':ID', $data['ID'], PDO::PARAM_INT);

        // Execute the update
        $stmt->execute();

        // Check if the update was successful
        if ($stmt->rowCount() > 0) {
            echo json_encode(['success' => true, 'message' => 'Book updated successfully']);
        } else {
            echo json_encode(['success' => false, 'error' => 'No changes were made']);
        }
    } else {
        echo json_encode(['success' => false, 'error' => 'Invalid data']);
    }
} catch (PDOException $e) {
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}

?>
