<?php
require_once 'config/db.php';
require_once 'includes/functions.php';
require_role(['admin', 'doctor', 'staff']);

$stmt = $pdo->query("SELECT * FROM doctors ORDER BY name ASC");
$doctors = $stmt->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jaiswal's Hospital Management System - Doctors</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/table.css">
</head>
<body>
    <div class="dashboard-container">
        <?php include 'includes/sidebar.php'; ?>
        
        <main class="main-content">
            <?php include 'includes/header.php'; ?>
            
            <div class="glass-card" style="padding: 2rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                    <h3>Doctor Schedules</h3>
                    <a href="add_doctor.php" class="btn btn-sm" style="width: auto;">+ Add Doctor</a>
                </div>

                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Specialization</th>
                                <th>Availability</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($doctors as $doctor): ?>
                            <tr>
                                <td>#<?php echo $doctor['id']; ?></td>
                                <td><?php echo $doctor['name']; ?></td>
                                <td><?php echo $doctor['specialization']; ?></td>
                                <td><?php echo $doctor['availability']; ?></td>
                                <td class="action-btns">
                                    <a href="edit_doctor.php?id=<?php echo $doctor['id']; ?>" class="btn btn-sm btn-secondary">Edit</a>
                                    <a href="assign_patient.php?doctor_id=<?php echo $doctor['id']; ?>" class="btn btn-sm" style="background: var(--secondary-color);">Assign Patient</a>
                                </td>
                            </tr>
                            <?php
endforeach; ?>
                            <?php if (empty($doctors)): ?>
                                <tr><td colspan="5" style="text-align: center; color: var(--text-muted);">No doctors found.</td></tr>
                            <?php
endif; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
