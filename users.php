<?php
require_once 'config/db.php';
require_once 'includes/functions.php';
require_role(['admin']);

$stmt = $pdo->query("SELECT * FROM users ORDER BY created_at DESC");
$users = $stmt->fetchAll();

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['add_user'])) {
    $username = clean_input($_POST['username']);
    $full_name = clean_input($_POST['full_name']);
    $role = clean_input($_POST['role']);
    $password = password_hash($_POST['password'], PASSWORD_BCRYPT);

    try {
        $stmt = $pdo->prepare("INSERT INTO users (username, password, role, full_name) VALUES (?, ?, ?, ?)");
        $stmt->execute([$username, $password, $role, $full_name]);
        redirect('users.php', 'User created successfully!');
    }
    catch (PDOException $e) {
        $error = "Failed to create user: " . $e->getMessage();
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jaiswal's Hospital Management System - Manage Users</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/table.css">
</head>
<body>
    <div class="dashboard-container">
        <?php include 'includes/sidebar.php'; ?>
        
        <main class="main-content">
            <?php include 'includes/header.php'; ?>
            
            <div class="stats-grid" style="grid-template-columns: 1.5fr 1fr; align-items: start;">
                <div class="glass-card" style="padding: 2rem;">
                    <h3>System Users</h3>
                    <div class="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Username</th>
                                    <th>Full Name</th>
                                    <th>Role</th>
                                    <th>Created At</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach ($users as $u): ?>
                                <tr>
                                    <td><?php echo $u['username']; ?></td>
                                    <td><?php echo $u['full_name']; ?></td>
                                    <td><span style="color: var(--primary-color); font-weight: 600;"><?php echo strtoupper($u['role']); ?></span></td>
                                    <td><?php echo date('M d, Y', strtotime($u['created_at'])); ?></td>
                                </tr>
                                <?php
endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="glass-card" style="padding: 2rem;">
                    <h3>Add System User</h3>
                    <?php if (isset($error)): ?>
                        <div class="alert alert-error"><?php echo $error; ?></div>
                    <?php
endif; ?>
                    <form method="POST">
                        <input type="hidden" name="add_user" value="1">
                        <div class="form-group">
                            <label>Username</label>
                            <input type="text" name="username" required>
                        </div>
                        <div class="form-group">
                            <label>Full Name</label>
                            <input type="text" name="full_name" required>
                        </div>
                        <div class="form-group">
                            <label>Password</label>
                            <input type="password" name="password" required>
                        </div>
                        <div class="form-group">
                            <label>Role</label>
                            <select name="role" class="btn btn-secondary" style="width: 100%; text-align: left; padding: 0.75rem;">
                                <option value="admin">Administrator</option>
                                <option value="doctor">Doctor</option>
                                <option value="staff">Staff</option>
                            </select>
                        </div>
                        <button type="submit" class="btn">Create User</button>
                    </form>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
