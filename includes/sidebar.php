<?php
// includes/sidebar.php
$current_page = basename($_SERVER['PHP_SELF']);
?>
<aside class="sidebar glass-card">
    <div class="sidebar-logo" style="font-size: 1.2rem; line-height: 1.2;">Jaiswal's Hospital Management System</div>
    <ul class="nav-links">
        <li class="nav-item">
            <a href="dashboard.php" class="nav-link <?php echo $current_page == 'dashboard.php' ? 'active' : ''; ?>">
                Dashboard
            </a>
        </li>
        <li class="nav-item">
            <a href="patients.php" class="nav-link <?php echo $current_page == 'patients.php' ? 'active' : ''; ?>">
                Patients
            </a>
        </li>
        <li class="nav-item">
            <a href="doctors.php" class="nav-link <?php echo $current_page == 'doctors.php' ? 'active' : ''; ?>">
                Doctors
            </a>
        </li>
        <li class="nav-item">
            <a href="billing.php" class="nav-link <?php echo $current_page == 'billing.php' ? 'active' : ''; ?>">
                Billing
            </a>
        </li>
        <?php if ($_SESSION['role'] === 'admin'): ?>
        <li class="nav-item">
            <a href="users.php" class="nav-link <?php echo $current_page == 'users.php' ? 'active' : ''; ?>">
                System Users
            </a>
        </li>
        <?php
endif; ?>
    </ul>
</aside>
