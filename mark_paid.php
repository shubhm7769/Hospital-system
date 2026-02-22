<?php
require_once 'config/db.php';
require_once 'includes/functions.php';
require_role(['admin', 'staff']);

if (isset($_GET['id'])) {
    $id = clean_input($_GET['id']);
    try {
        $stmt = $pdo->prepare("UPDATE billing SET payment_status = 'Paid' WHERE id = ?");
        $stmt->execute([$id]);
        redirect('billing.php', 'Bill marked as paid.');
    }
    catch (PDOException $e) {
        redirect('billing.php', 'Failed to update payment status.', 'error');
    }
}
else {
    redirect('billing.php');
}
?>
