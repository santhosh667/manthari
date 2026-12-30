<?php
session_start();
ini_set('upload_max_filesize', '40000M');
ini_set('post_max_size', '40000M');
ini_set('max_input_time', 300000);
ini_set('max_execution_time', '-1');

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

/*Email Template Render*/
function render_email($email, $data)
{
    ob_start();
    include "enquiry-form.phtml";
    return ob_get_contents();
}

if ($_POST) {
    $data['query'] = isset($_POST['query']) ? $_POST['query'] : '';

    $body = render_email('email', $data);

    $subject = "You have a message from your client from Enquiry Page";

    $toList = ["info@manthari.in", "support@manthari.in", "santhoshkathirvel007@gmail.com"];
    $from = "info@manthari.in";

    //PHPMailer Object
    $mail = new PHPMailer\PHPMailer\PHPMailer(); //Argument true in constructor enables exceptions

    // $mail->SMTPDebug = 3;  
    $mail->SMTPDebug = false;
    //Set PHPMailer to use SMTP.
    $mail->isSMTP();
    //Set SMTP host name                          
    $mail->Host = "smtp.gmail.com";
    //Set this to true if SMTP host requires authentication to send email
    $mail->SMTPAuth = true;
    //Provide username and password     
    $mail->Username = "santhoshkathirvel007@gmail.com";
    $mail->Password = "lsvmugipedlrwtyw";
    //If SMTP requires TLS encryption then set it
    $mail->SMTPSecure = "ssl";
    //Set TCP port to connect to
    $mail->Port = 465;

    //From email address and name
    $mail->From = $from;
    $mail->FromName = "Enquiry form details";

    //To addresses (send enquiry to both info and support)
    foreach ($toList as $recipient) {
        $mail->addAddress($recipient);
    }

    //Address to which recipient will reply
    // $mail->addReplyTo("aaranrims@yourdomain.com", "Reply");

    //CC and BCC
    //$mail->addCC("aaranrims@gmail.com");
    //$mail->addBCC("bcc@example.com");

    //Send HTML or Plain Text email
    $mail->isHTML(true);

    $mail->Subject = $subject;
    $mail->Body = $body;


    try {
        $mail->send();
        echo "sent";
        $_SESSION['status'] = "success";
    } catch (Exception $e) {
        print_r(error_get_last());
        echo "Error: Message not accepted";
        $_SESSION['status'] = "failure";
    }

}
header("Location: https://manthari.in");
//header("Location: ". $_SERVER['HTTP_REFERER']);
exit;
?>