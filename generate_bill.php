<?php
require_once 'config/db.php';
require_once 'includes/functions.php';
require_role(['admin', 'staff']);

$patients = $pdo->query("SELECT * FROM patients ORDER BY name ASC")->fetchAll();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $patient_id = $_POST['patient_id'];
    $consultation_fees = $_POST['consultation_fees'] ?: 0;
    $treatment_charges = $_POST['treatment_charges'] ?: 0;
    $medicine_charges = $_POST['medicine_charges'] ?: 0;

    try {
        $stmt = $pdo->prepare("INSERT INTO billing (patient_id, consultation_fees, treatment_charges, medicine_charges) VALUES (?, ?, ?, ?)");
        $stmt->execute([$patient_id, $consultation_fees, $treatment_charges, $medicine_charges]);
        redirect('billing.php', 'Bill generated successfully!');
    }
    catch (PDOException $e) {
        $error = "Failed to generate bill: " . $e->getMessage();
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jaiswal's Hospital Management System - Generate Bill</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="dashboard-container">
        <?php include 'includes/sidebar.php'; ?>
        
        <main class="main-content">
            <?php include 'includes/header.php'; ?>
            
            <div class="glass-card" style="padding: 2rem; max-width: 600px; margin: auto;">
                <h3>Generate New Patient Bill</h3>
                <p style="color: var(--text-muted); margin-bottom: 2rem;">Enter the fee details for the patient.</p>

                <?php if (isset($error)): ?>
                    <div class="alert alert-error"><?php echo $error; ?></div>
                <?php
endif; ?>

                <form method="POST">
                    <div class="form-group">
                        <label>Select Patient</label>
                        <select name="patient_id" class="btn btn-secondary" style="width: 100%; text-align: left; padding: 0.75rem;">
                            <?php foreach ($patients as $p): ?>
                                <option value="<?php echo $p['id']; ?>"><?php echo $p['name']; ?> (#<?php echo $p['id']; ?>)</option>
                            <?php
endforeach; ?>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label>Consultation Fees ($)</label>
                        <input type="number" step="0.01" name="consultation_fees" value="50.00" required>
                    </div>

                    <div class="form-group">
                        <label>Treatment Charges ($)</label>
                        <input type="number" step="0.01" name="treatment_charges" value="0.00">
                    </div>

                    <div class="form-group">
                        <label>Medicine Charges ($)</label>
                        <input type="number" step="0.01" name="medicine_charges" value="0.00">
                    </div>

                    <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                        <button type="submit" class="btn">Generate Bill</button>
                        <a href="billing.php" class="btn btn-secondary" style="text-align: center; text-decoration: none;">Cancel</a>
                    </div>
                </form>
            </div>
        </main>
    </div>
</body>
</html>
