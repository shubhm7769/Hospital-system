<?php
require_once 'config/db.php';
require_once 'includes/functions.php';
require_role(['admin', 'staff']);

if (isset($_GET['id'])) {
    $id = clean_input($_GET['id']);
    try {
        $stmt = $pdo->prepare("DELETE FROM patients WHERE id = ?");
        $stmt->execute([$id]);
        redirect('patients.php', 'Patient record deleted.');
    }
    catch (PDOException $e) {
        redirect('patients.php', 'Failed to delete record.', 'error');
    }
}
else {
    redirect('patients.php');
}
?>
