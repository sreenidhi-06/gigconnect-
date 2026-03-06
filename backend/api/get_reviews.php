<?php
require_once __DIR__ . "/cors.php";
require_once __DIR__ . "/../config/db.php";

try {
    $database = new Database();
    $conn = $database->getConnection();

    $gigconnect_id = isset($_GET["gigconnect_id"]) ? intval($_GET["gigconnect_id"]) : null;

    if ($gigconnect_id) {
        // Get reviews for a specific gigconnect
        $stmt = $conn->prepare("
            SELECT 
                r.id,
                r.rating,
                r.comment,
                r.created_at,
                u.name AS client_name,
                f.name AS gigconnect_name
            FROM reviews r
            JOIN users u ON r.client_id = u.id
            JOIN users f ON r.gigconnect_id = f.id
            WHERE r.gigconnect_id = :gigconnect_id
            ORDER BY r.created_at DESC
        ");
        $stmt->execute([":gigconnect_id" => $gigconnect_id]);
    } else {
        // Get all recent reviews for home page
        $stmt = $conn->prepare("
            SELECT 
                r.id,
                r.rating,
                r.comment,
                r.created_at,
                u.name AS client_name,
                f.name AS gigconnect_name
            FROM reviews r
            JOIN users u ON r.client_id = u.id
            JOIN users f ON r.gigconnect_id = f.id
            ORDER BY r.created_at DESC
            LIMIT 6
        ");
        $stmt->execute();
    }

    $reviews = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($reviews);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Server error", "details" => $e->getMessage()]);
}
?>
