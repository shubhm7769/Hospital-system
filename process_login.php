<?php
// process_login.php
require_once 'config/db.php';
require_once 'includes/functions.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = clean_input($_POST['username']);
    $password = $_POST['password'];

    if (empty($username) || empty($password)) {
        redirect('index.php', 'Please fill in all fields.', 'error');
    }

    try {
        $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ?");
        $stmt->execute([$username]);
        $user = $stmt->fetch();

        if ($user && password_verify($password, $user['password'])) {
            // Success
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['username'] = $user['username'];
            $_SESSION['role'] = $user['role'];
            $_SESSION['full_name'] = $user['full_name'];

            redirect('dashboard.php', 'Welcome back, ' . $user['full_name']);
        }
        else {
            // Invalid credentials
            redirect('index.php', 'Invalid username or password.', 'error');
        }
    }
    catch (PDOException $e) {
        redirect('index.php', 'Something went wrong. Please try again later.', 'error');
    }
}
else {
    redirect('index.php');
}
?>
