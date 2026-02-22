<?php
require_once 'config/db.php';
require_once 'includes/functions.php';
require_role(['admin', 'doctor', 'staff']);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = clean_input($_POST['name']);
    $age = clean_input($_POST['age']);
    $gender = clean_input($_POST['gender']);
    $contact = clean_input($_POST['contact']);
    $disease = clean_input($_POST['disease']);
    $medical_history = clean_input($_POST['medical_history']);

    try {
        $stmt = $pdo->prepare("INSERT INTO patients (name, age, gender, contact, disease, medical_history) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$name, $age, $gender, $contact, $disease, $medical_history]);
        redirect('patients.php', 'Patient added successfully!');
    }
    catch (PDOException $e) {
        $error = "Failed to add patient: " . $e->getMessage();
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jaiswal's Hospital Management System - Add Patient</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="dashboard-container">
        <?php include 'includes/sidebar.php'; ?>
        
        <main class="main-content">
            <?php include 'includes/header.php'; ?>
            
            <div class="glass-card" style="padding: 2rem; max-width: 800px; margin: auto;">
                <h3>Add New Patient</h3>
                <p style="color: var(--text-muted); margin-bottom: 2rem;">Please fill in the patient details.</p>

                <?php if (isset($error)): ?>
                    <div class="alert alert-error"><?php echo $error; ?></div>
                <?php
endif; ?>

                <form method="POST">
                    <div class="stats-grid" style="grid-template-columns: 1fr 1fr;">
                        <div class="form-group">
                            <label>Full Name</label>
                            <input type="text" name="name" required>
                        </div>
                        <div class="form-group">
                            <label>Age</label>
                            <input type="number" name="age" required>
                        </div>
                        <div class="form-group">
                            <label>Gender</label>
                            <select name="gender" class="btn btn-secondary" style="width: 100%; text-align: left; padding: 0.75rem;">
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Contact Number</label>
                            <input type="text" name="contact" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label>Disease / Condition</label>
                        <input type="text" name="disease" required>
                    </div>

                    <div class="form-group">
                        <label>Medical History</label>
                        <textarea name="medical_history" rows="4" style="width: 100%; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); border-radius: 8px; color: #fff; padding: 1rem;"></textarea>
                    </div>

                    <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                        <button type="submit" class="btn">Save Patient</button>
                        <a href="patients.php" class="btn btn-secondary" style="text-align: center; text-decoration: none;">Cancel</a>
                    </div>
                </form>
            </div>
        </main>
    </div>
</body>
</html>
