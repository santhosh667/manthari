<?php
session_start();

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

/* Email template renderer */
function render_email($email, $data)
{
    ob_start();
    include "contact-form.phtml"; // your HTML email template
    return ob_get_clean();
}

if ($_POST) {
    // Collect form data
    $data['name'] = $_POST['name'] ?? '';
    $data['number'] = $_POST['number'] ?? '';
    $data['email'] = $_POST['email'] ?? '';
    $data['business'] = $_POST['business'] ?? '';
    $data['state'] = $_POST['state'] ?? '';
    $data['query'] = $_POST['query'] ?? '';

    /* ------------------- EMAIL ------------------- */
    $body = render_email('email', $data);
    $subject = "New enquiry received from website";
    $toList = ["info@manthari.in", "support@manthari.in", "santhoshkathirvel007@gmail.com"];
    $from = "info@manthari.in";

    $mail = new PHPMailer\PHPMailer\PHPMailer();
    $mail->isSMTP();
    $mail->Host = "smtp.gmail.com";
    $mail->SMTPAuth = true;
    $mail->Username = "santhoshkathirvel007@gmail.com"; // your Gmail
    $mail->Password = "lsvmugipedlrwtyw";        // App password
    $mail->SMTPSecure = "ssl";
    $mail->Port = 465;

    $mail->From = $from;
    $mail->FromName = "Website Contact";
    foreach ($toList as $recipient) {
        $mail->addAddress($recipient);
    }

    $mail->isHTML(true);
    $mail->Subject = $subject;
    $mail->Body = $body;

    $sentOk = false;
    try {
        $sentOk = $mail->send();
        $_SESSION['status'] = $sentOk ? "success" : "failure";
    } catch (Exception $e) {
        $_SESSION['status'] = "failure";
    }

    /* ------------------- GOOGLE SHEETS ------------------- */
    $googleWebhook = "https://script.google.com/macros/s/AKfycbz1NvFYVT6kmNOoTWeGyr041ZKhGPHz4y4rJpQZExDxi9AkImf2AhHCPhaoDhJr5Tti/exec";

    $payload = json_encode($data);

    $ch = curl_init($googleWebhook);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, ["Content-Type: application/json"]);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);

    $response = curl_exec($ch);
    if (curl_errno($ch)) {
        error_log('Curl error: ' . curl_error($ch));
    }
    curl_close($ch);

    error_log("Google Sheets Response: " . $response);

    /* ------------------- RESPONSE (NO WHATSAPP REDIRECT) ------------------- */
    $isAjax = !empty($_SERVER['HTTP_X_REQUESTED_WITH']) && strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest';
    if ($isAjax) {
        header('Content-Type: application/json');
        echo json_encode([
            'status' => ($_SESSION['status'] === 'success') ? 'success' : 'error'
        ]);
        exit;
    }

    header("Location: contact.php?sent=" . (($_SESSION['status'] === 'success') ? '1' : '0'));
    exit;
}
?>