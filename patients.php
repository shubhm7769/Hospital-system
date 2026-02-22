<?php
require_once 'config/db.php';
require_once 'includes/functions.php';
require_role(['admin', 'doctor', 'staff']);

$search = isset($_GET['search']) ? clean_input($_GET['search']) : '';

if ($search) {
    $stmt = $pdo->prepare("SELECT * FROM patients WHERE name LIKE ? OR id LIKE ? ORDER BY created_at DESC");
    $stmt->execute(["%$search%", "%$search%"]);
}
else {
    $stmt = $pdo->query("SELECT * FROM patients ORDER BY created_at DESC");
}
$patients = $stmt->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jaiswal's Hospital Management System - Patients</title>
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
                    <h3>Patient Records</h3>
                    <a href="add_patient.php" class="btn btn-sm" style="width: auto;">+ New Patient</a>
                </div>

                <form class="search-bar" method="GET">
                    <input type="text" name="search" placeholder="Search by name or ID..." value="<?php echo $search; ?>">
                    <button type="submit" class="btn btn-sm" style="width: auto;">Search</button>
                </form>

                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Age</th>
                                <th>Gender</th>
                                <th>Contact</th>
                                <th>Disease</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($patients as $patient): ?>
                            <tr>
                                <td>#<?php echo $patient['id']; ?></td>
                                <td><?php echo $patient['name']; ?></td>
                                <td><?php echo $patient['age']; ?></td>
                                <td><?php echo $patient['gender']; ?></td>
                                <td><?php echo $patient['contact']; ?></td>
                                <td><?php echo $patient['disease']; ?></td>
                                <td class="action-btns">
                                    <a href="edit_patient.php?id=<?php echo $patient['id']; ?>" class="btn btn-sm btn-secondary">Edit</a>
                                    <a href="delete_patient.php?id=<?php echo $patient['id']; ?>" class="btn btn-sm btn-error" style="background: rgba(239, 68, 68, 0.4);" onclick="return confirm('Are you sure?')">Delete</a>
                                </td>
                            </tr>
                            <?php
endforeach; ?>
                            <?php if (empty($patients)): ?>
                                <tr><td colspan="7" style="text-align: center; color: var(--text-muted);">No patients found.</td></tr>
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
