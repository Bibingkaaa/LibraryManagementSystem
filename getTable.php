<?php
header('Content-Type: application/json');

$servername = "localhost";
$username = "root";
$password = ""; // Replace with your database password
$dbname = "book"; // Replace with your database name

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

// Get the search query and status filter from the request (if provided)
$search = isset($_GET['search']) ? $_GET['search'] : '';
$status = isset($_GET['status']) ? $_GET['status'] : ''; // Get the status filter (e.g., 'Checked Out')

// Build SQL query with optional search and status filter
$sql = "SELECT ID, Title, Genre, Publisher, Author, Status FROM books";
$conditions = [];

if ($search) {
    $conditions[] = "(Title LIKE '%" . $conn->real_escape_string($search) . "%' 
                      OR Author LIKE '%" . $conn->real_escape_string($search) . "%' 
                      OR Genre LIKE '%" . $conn->real_escape_string($search) . "%')";
}

if ($status) {
    $conditions[] = "Status = '" . $conn->real_escape_string($status) . "'";
}

if (count($conditions) > 0) {
    $sql .= " WHERE " . implode(" AND ", $conditions);
}

$result = $conn->query($sql);

$data = [];
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
}

echo json_encode($data);
$conn->close();
?>
