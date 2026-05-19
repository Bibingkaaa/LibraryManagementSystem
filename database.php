<?php
// Database connection settings
$servername = "localhost";
$username = "root";
$password = ""; // Replace with your actual database password
$dbname = "book"; // Replace with your database name

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    echo json_encode(["error" => "Database connection failed: " . $conn->connect_error]);
    exit; // Stop further execution
}
?>