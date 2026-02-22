<?php
// includes/header.php
if (!isset($_SESSION)) {
    session_start();
}
?>
<header class="header">
    <div class="user-info">
        <h2>Dashboard Overview</h2>
        <p style="color: var(--text-muted);">Welcome, <?php echo $_SESSION['full_name']; ?> (<?php echo ucfirst($_SESSION['role']); ?>)</p>
    </div>
    <div class="header-actions">
        <a href="logout.php" class="btn" style="width: auto; padding: 0.5rem 1rem;">Logout</a>
    </div>
</header>
