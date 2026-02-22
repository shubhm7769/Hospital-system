<?php
require_once 'config/db.php';
require_once 'includes/functions.php';
require_role(['admin', 'doctor', 'staff']);

if (!isset($_GET['doctor_id'])) {
    redirect('doctors.php');
}

$doctor_id = clean_input($_GET['doctor_id']);
$doctor = $pdo->prepare("SELECT * FROM doctors WHERE id = ?");
$doctor->execute([$doctor_id]);
$doctor = $doctor->fetch();

if (!$doctor) {
    redirect('doctors.php', 'Doctor not found.', 'error');
}

$patients = $pdo->query("SELECT * FROM patients ORDER BY name ASC")->fetchAll();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $patient_id = $_POST['patient_id'];
    $appointment_date = $_POST['appointment_date'];

    try {
        $stmt = $pdo->prepare("INSERT INTO appointments (patient_id, doctor_id, appointment_date) VALUES (?, ?, ?)");
        $stmt->execute([$patient_id, $doctor_id, $appointment_date]);
        redirect('doctors.php', 'Patient assigned to doctor successfully!');
    }
    catch (PDOException $e) {
        $error = "Failed to assign patient: " . $e->getMessage();
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jaiswal's Hospital Management System - Assign Patient</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="dashboard-container">
        <?php include 'includes/sidebar.php'; ?>
        
        <main class="main-content">
            <?php include 'includes/header.php'; ?>
            
            <div class="glass-card" style="padding: 2rem; max-width: 600px; margin: auto;">
                <h3>Assign Patient to Dr. <?php echo $doctor['name']; ?></h3>
                <p style="color: var(--text-muted); margin-bottom: 2rem;">Create a new appointment/assignment.</p>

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
                        <label>Appointment Date & Time</label>
                        <input type="datetime-local" name="appointment_date" required>
                    </div>

                    <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                        <button type="submit" class="btn">Confirm Assignment</button>
                        <a href="doctors.php" class="btn btn-secondary" style="text-align: center; text-decoration: none;">Cancel</a>
                    </div>
                </form>
            </div>
        </main>
    </div>
</body>
</html>
