<?php
require_once 'config/db.php';
require_once 'includes/functions.php';
require_role(['admin']);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = clean_input($_POST['name']);
    $specialization = clean_input($_POST['specialization']);
    $availability = clean_input($_POST['availability']);

    try {
        $stmt = $pdo->prepare("INSERT INTO doctors (name, specialization, availability) VALUES (?, ?, ?)");
        $stmt->execute([$name, $specialization, $availability]);
        redirect('doctors.php', 'Doctor added successfully!');
    }
    catch (PDOException $e) {
        $error = "Failed to add doctor: " . $e->getMessage();
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jaiswal's Hospital Management System - Add Doctor</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="dashboard-container">
        <?php include 'includes/sidebar.php'; ?>
        
        <main class="main-content">
            <?php include 'includes/header.php'; ?>
            
            <div class="glass-card" style="padding: 2rem; max-width: 600px; margin: auto;">
                <h3>Add New Doctor</h3>
                <p style="color: var(--text-muted); margin-bottom: 2rem;">Register a new doctor in the system.</p>

                <?php if (isset($error)): ?>
                    <div class="alert alert-error"><?php echo $error; ?></div>
                <?php
endif; ?>

                <form method="POST">
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" name="name" required>
                    </div>
                    <div class="form-group">
                        <label>Specialization</label>
                        <input type="text" name="specialization" placeholder="e.g. Cardiologist" required>
                    </div>
                    <div class="form-group">
                        <label>Availability</label>
                        <input type="text" name="availability" placeholder="e.g. Mon-Fri, 9am - 5pm" required>
                    </div>

                    <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                        <button type="submit" class="btn">Register Doctor</button>
                        <a href="doctors.php" class="btn btn-secondary" style="text-align: center; text-decoration: none;">Cancel</a>
                    </div>
                </form>
            </div>
        </main>
    </div>
</body>
</html>
