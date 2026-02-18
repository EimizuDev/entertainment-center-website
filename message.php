<?php
require 'vendor/autoload.php';
use PHPMailer\PHPMailer\PHPMailer;

$name = $_POST["name"];
$surname = $_POST['surname'];
$email = $_POST['email'];
$phone = $_POST['phone'];
$message = $_POST['message'];

if (!empty($email) && !empty($message)) {
    if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $mail = new PHPMailer(true);

        try {
            $mail->isSMTP();
            $mail->Host = '';
            $mail->Port = ;
            $mail->SMTPDebug = 0;
            $mail->SMTPAuth = true;
            $mail->Username = '';
            $mail->Password = '';
            $mail->setFrom('', "$name $surname");
            $mail->addReplyTo($email, "$name $surname");
            $mail->addAddress('');

	    $mail->CharSet = 'UTF-8';
	    $mail->setLanguage('lt');
            $mail->isHTML(false);
            $mail->Subject = "Nuo $name $surname <>";
            $mail->Body = "Vardas: $name\nPavardė: $surname\nEl. paštas: $email\nTelefono Nr: $phone\n\nŽinutė: $message";

            $mail->send();
            echo "Jūsų žinutė išsiųsta";
        } catch (Exception $e) {
            echo "Atsiprašome, nepavyko išsiųsti jūsų žinutės!";
        }
    } else {
        echo "Įveskite taisyklingą el. pašto adresą!";
    }
} else {
    echo "El. pašto ir žinutės laukai privalomi!";
}
?>
