<?php
require_once 'config/db.php';
require_once 'includes/functions.php';
require_role(['admin', 'staff', 'doctor']);

if (!isset($_GET['id'])) {
    redirect('billing.php');
}

$id = clean_input($_GET['id']);
$stmt = $pdo->prepare("SELECT b.*, p.name as patient_name, p.contact, p.age, p.gender FROM billing b JOIN patients p ON b.patient_id = p.id WHERE b.id = ?");
$stmt->execute([$id]);
$bill = $stmt->fetch();

if (!$bill) {
    redirect('billing.php', 'Bill not found.', 'error');
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bill Receipt #<?php echo $bill['id']; ?> - HMS</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/table.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
    <style>
        @media print {
            .sidebar, .btn, .header-actions, .export-btns { display: none !important; }
            .main-content { padding: 0 !important; }
            .glass-card { box-shadow: none !important; border: 1px solid #ccc !important; color: #000 !important; }
            .dashboard-container { display: block !important; }
            body { background: #fff !important; color: #000 !important; }
        }
        .bill-header { border-bottom: 2px solid #f1f5f9; padding-bottom: 1.5rem; margin-bottom: 2.5rem; display: flex; justify-content: space-between; }
        .bill-row { display: flex; justify-content: space-between; margin-bottom: 1rem; font-size: 1rem; }
        .bill-total { border-top: 2px solid #f1f5f9; margin-top: 2rem; padding-top: 1.5rem; font-size: 1.5rem; font-weight: 800; color: var(--primary); }
        .receipt-area { background: #ffffff !important; color: #1e293b !important; }
    </style>
</head>
<body>
    <div class="dashboard-container">
        <?php include 'includes/sidebar.php'; ?>
        
        <main class="main-content">
            <div id="bill-receipt" class="glass-card receipt-area" style="padding: 4rem; max-width: 700px; margin: auto;">
                <div class="bill-header">
                    <div>
                        <h2 style="color: var(--primary); margin-bottom: 0.5rem; font-size: 1.5rem;">Jaiswal's Hospital Management System</h2>
                        <p style="color: var(--text-muted); font-weight: 500;">123 Healthcare Ave, Medical City</p>
                    </div>
                    <div style="text-align: right;">
                        <h1 style="margin-bottom: 0.5rem; font-size: 2rem;">INVOICE</h1>
                        <p style="font-weight: 700; color: var(--text-main);">#<?php echo $bill['id']; ?></p>
                        <p style="color: var(--text-muted);"><?php echo date('M d, Y', strtotime($bill['created_at'])); ?></p>
                    </div>
                </div>

                <div style="margin-bottom: 3rem; display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                    <div>
                        <h4 style="margin-bottom: 1rem; text-transform: uppercase; color: var(--text-muted); font-size: 0.8rem; letter-spacing: 0.1em;">Bill To:</h4>
                        <p style="font-size: 1.25rem; font-weight: 800;"><?php echo $bill['patient_name']; ?></p>
                        <p style="color: var(--text-muted); font-weight: 500;"><?php echo $bill['age']; ?> Years / <?php echo $bill['gender']; ?></p>
                        <p style="color: var(--text-muted); font-weight: 500;">Contact: <?php echo $bill['contact']; ?></p>
                    </div>
                </div>

                <div style="margin-bottom: 3rem;">
                    <h4 style="margin-bottom: 1.5rem; text-transform: uppercase; color: var(--text-muted); font-size: 0.8rem; letter-spacing: 0.1em;">Services Provided:</h4>
                    <div class="bill-row">
                        <span style="font-weight: 600;">Consultation Fees</span>
                        <span style="font-weight: 700;">$<?php echo number_format($bill['consultation_fees'], 2); ?></span>
                    </div>
                    <div class="bill-row">
                        <span style="font-weight: 600;">Treatment Charges</span>
                        <span style="font-weight: 700;">$<?php echo number_format($bill['treatment_charges'], 2); ?></span>
                    </div>
                    <div class="bill-row">
                        <span style="font-weight: 600;">Medicine Charges</span>
                        <span style="font-weight: 700;">$<?php echo number_format($bill['medicine_charges'], 2); ?></span>
                    </div>
                    <div class="bill-row bill-total">
                        <span>Total Amount</span>
                        <span>$<?php echo number_format($bill['total_amount'], 2); ?></span>
                    </div>
                </div>

                <div style="text-align: center; margin-top: 4rem; border-top: 1px dashed #e2e8f0; padding-top: 2rem;">
                    <p style="color: var(--text-muted); font-size: 0.95rem; font-style: italic;">"Wishing you a speedy and healthy recovery."</p>
                    <p style="margin-top: 1rem; font-weight: 700; color: var(--primary);">Authorized Signature</p>
                </div>
            </div>

            <div class="export-btns" style="margin-top: 3rem; display: flex; gap: 1.5rem; justify-content: center;">
                <button onclick="window.print()" class="btn" style="width: auto; padding: 0.8rem 2rem;">Print Bill</button>
                <button id="download-pdf" class="btn" style="width: auto; padding: 0.8rem 2rem; background: var(--success-gradient);">Download PDF</button>
                <button id="download-image" class="btn" style="width: auto; padding: 0.8rem 2rem; background: var(--warning-gradient);">Save as Photo</button>
                <a href="billing.php" class="btn btn-secondary" style="width: auto; padding: 0.8rem 2rem; text-decoration: none;">Back</a>
            </div>
        </main>
    </div>

    <script>
        // PDF Generation
        document.getElementById('download-pdf').addEventListener('click', function() {
            const element = document.getElementById('bill-receipt');
            const opt = {
                margin: 0.5,
                filename: 'HMS_Bill_<?php echo $bill["id"]; ?>.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true },
                jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
            };
            html2pdf().from(element).set(opt).save();
        });

        // Image Generation
        document.getElementById('download-image').addEventListener('click', function() {
            const element = document.getElementById('bill-receipt');
            html2canvas(element, { scale: 2 }).then(canvas => {
                const link = document.createElement('a');
                link.download = 'HMS_Bill_<?php echo $bill["id"]; ?>.png';
                link.href = canvas.toDataURL("image/png");
                link.click();
            });
        });
    </script>
</body>
</html>
