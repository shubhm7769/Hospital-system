<?php
require_once 'config/db.php';
require_once 'includes/functions.php';
require_role(['admin', 'staff']);

$stmt = $pdo->query("SELECT b.*, p.name as patient_name FROM billing b JOIN patients p ON b.patient_id = p.id ORDER BY b.created_at DESC");
$bills = $stmt->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jaiswal's Hospital Management System - Billing</title>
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
                    <h3>Billing Records</h3>
                    <a href="generate_bill.php" class="btn btn-sm" style="width: auto;">+ New Bill</a>
                </div>

                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Bill ID</th>
                                <th>Patient</th>
                                <th>Total Amount</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($bills as $bill): ?>
                            <tr>
                                <td>#<?php echo $bill['id']; ?></td>
                                <td><?php echo $bill['patient_name']; ?></td>
                                <td>$<?php echo number_format($bill['total_amount'], 2); ?></td>
                                <td>
                                    <span class="status-<?php echo strtolower($bill['payment_status']); ?>">
                                        <?php echo $bill['payment_status']; ?>
                                    </span>
                                </td>
                                <td><?php echo date('M d, Y', strtotime($bill['created_at'])); ?></td>
                                <td class="action-btns">
                                    <a href="view_bill.php?id=<?php echo $bill['id']; ?>" class="btn btn-sm btn-secondary">View/Print</a>
                                    <?php if ($bill['payment_status'] == 'Unpaid'): ?>
                                        <a href="mark_paid.php?id=<?php echo $bill['id']; ?>" class="btn btn-sm" style="background: var(--secondary-color);">Mark Paid</a>
                                    <?php
    endif; ?>
                                </td>
                            </tr>
                            <?php
endforeach; ?>
                            <?php if (empty($bills)): ?>
                                <tr><td colspan="6" style="text-align: center; color: var(--text-muted);">No billing records found.</td></tr>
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
