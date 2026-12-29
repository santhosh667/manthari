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
    $to = "admin@manthari.in";
    $from = "admin@manthari.in";

    $mail = new PHPMailer\PHPMailer\PHPMailer();
    $mail->isSMTP();
    $mail->Host = "smtp.gmail.com";
    $mail->SMTPAuth = true;
    $mail->Username = "precise3dmdre@gmail.com"; // your Gmail
    $mail->Password = "nctdxqoxvqhflyaj";        // App password
    $mail->SMTPSecure = "ssl";
    $mail->Port = 465;

    $mail->From = $from;
    $mail->FromName = "Website Contact";
    $mail->addAddress($to);

    $mail->isHTML(true);
    $mail->Subject = $subject;
    $mail->Body = $body;

    try {
        $mail->send();
        $_SESSION['status'] = "success";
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

    /* ------------------- WHATSAPP REDIRECT ------------------- */
    $whatsappMessage =
        "Hello, I would like to make an enquiry:%0A" .
        "Name: {$data['name']}%0A" .
        "Mobile: {$data['number']}%0A" .
        "Email: {$data['email']}%0A" .
        "business: {$data['business']}%0A" .
        "State: {$data['state']}%0A" .
        "Query: {$data['query']}";

    $whatsappURL = "https://wa.me/916383990217?text=" . $whatsappMessage;

    // Redirect user to WhatsApp after submission
    header("Location: " . $whatsappURL);
    exit;
}
?>