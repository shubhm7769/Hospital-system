<?php
// includes/functions.php

session_start();

/**
 * Redirect with a message
 */
function redirect($url, $message = '', $type = 'success')
{
    if ($message) {
        $_SESSION['flash_message'] = $message;
        $_SESSION['flash_type'] = $type;
    }
    header("Location: $url");
    exit();
}

/**
 * Check if user is logged in
 */
function is_logged_in()
{
    return isset($_SESSION['user_id']);
}

/**
 * Require specific role
 */
function require_role($roles)
{
    if (!is_logged_in()) {
        redirect('login.php', 'Please login to access this page.', 'error');
    }

    if (is_array($roles)) {
        if (!in_array($_SESSION['role'], $roles)) {
            redirect('dashboard.php', 'Unauthorized access.', 'error');
        }
    }
    else {
        if ($_SESSION['role'] !== $roles) {
            redirect('dashboard.php', 'Unauthorized access.', 'error');
        }
    }
}

/**
 * Clean user input
 */
function clean_input($data)
{
    return htmlspecialchars(stripslashes(trim($data)));
}
?>
