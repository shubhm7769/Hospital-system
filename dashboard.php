<?php
require_once 'config/db.php';
require_once 'includes/functions.php';
require_role(['admin', 'doctor', 'staff']);

// Fetch some quick stats
$patient_count = $pdo->query("SELECT COUNT(*) FROM patients")->fetchColumn();
$doctor_count = $pdo->query("SELECT COUNT(*) FROM doctors")->fetchColumn();
$billing_total = $pdo->query("SELECT SUM(total_amount) FROM billing WHERE payment_status = 'Paid'")->fetchColumn() ?: 0;
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jaiswal's Hospital Management System - Dashboard</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="dashboard-container">
        <?php include 'includes/sidebar.php'; ?>
        
        <main class="main-content">
            <?php include 'includes/header.php'; ?>
            
            <div class="stats-grid">
                <div class="stat-card glass-card">
                    <div class="stat-title">Total Patients</div>
                    <div class="stat-value"><?php echo $patient_count; ?></div>
                </div>
                <div class="stat-card glass-card">
                    <div class="stat-title">Registered Doctors</div>
                    <div class="stat-value"><?php echo $doctor_count; ?></div>
                </div>
                <div class="stat-card glass-card">
                    <div class="stat-title">Total Revenue</div>
                    <div class="stat-value">$<?php echo number_format($billing_total, 2); ?></div>
                </div>
            </div>

            <div class="glass-card" style="padding: 2rem;">
                <h3>Recent Activities</h3>
                <p style="color: var(--text-muted); margin-top: 1rem;">System activities will appear here.</p>
            </div>
        </main>
    </div>
</body>
</html>
