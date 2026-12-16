<?php
// ---------------------------------------------------------------------------
// GPTL contact form handler. This block is placed at the top of contact.php.
// Change the two addresses below if needed.
// ---------------------------------------------------------------------------
$CONTACT_TO   = 'info@gptl.com.bd';      // where messages are delivered
$CONTACT_FROM = 'no-reply@gptl.com.bd';  // must be an address on this website's domain

function h($value) {
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}
// Removes line breaks so a visitor cannot add extra email headers.
function one_line($value) {
    return trim(preg_replace('/[\r\n\t]+/', ' ', (string) $value));
}

$form   = array('name' => '', 'email' => '', 'phone' => '', 'subject' => '', 'message' => '');
$errors = array();
$sent   = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    foreach ($form as $key => $unused) {
        $raw = isset($_POST[$key]) && is_string($_POST[$key]) ? $_POST[$key] : '';
        $form[$key] = $key === 'message' ? trim($raw) : one_line($raw);
    }
    $honeypot = isset($_POST['website']) && is_string($_POST['website']) ? trim($_POST['website']) : '';

    if ($form['name'] === '' || strlen($form['name']) > 100) {
        $errors[] = 'Please enter your name.';
    }
    if (!filter_var($form['email'], FILTER_VALIDATE_EMAIL) || strlen($form['email']) > 150) {
        $errors[] = 'Please enter a valid email address.';
    }
    if (strlen($form['phone']) > 30 || ($form['phone'] !== '' && !preg_match('/^[0-9+()\-\s.]+$/', $form['phone']))) {
        $errors[] = 'Please enter a valid phone number.';
    }
    if ($form['subject'] === '' || strlen($form['subject']) > 150) {
        $errors[] = 'Please enter a subject.';
    }
    if ($form['message'] === '' || strlen($form['message']) > 5000) {
        $errors[] = 'Please write your message (up to 5000 characters).';
    }

    if ($honeypot !== '') {
        // Filled only by spam robots: pretend it worked and send nothing.
        $sent = true;
    } elseif (!$errors) {
        $body = "New message from the GPTL website contact form\n\n"
              . "Name:    {$form['name']}\n"
              . "Email:   {$form['email']}\n"
              . "Phone:   " . ($form['phone'] !== '' ? $form['phone'] : '-') . "\n"
              . "Subject: {$form['subject']}\n\n"
              . "Message:\n{$form['message']}\n";
        $headers = "From: GPTL Website <{$CONTACT_FROM}>\r\n"
                 . "Reply-To: {$form['email']}\r\n"
                 . "MIME-Version: 1.0\r\n"
                 . "Content-Type: text/plain; charset=UTF-8\r\n";
        $subject = '=?UTF-8?B?' . base64_encode('Website enquiry: ' . $form['subject']) . '?=';

        if (@mail($CONTACT_TO, $subject, $body, $headers)) {
            $sent = true;
        } else {
            $errors[] = 'Sorry, your message could not be sent. Please email us at ' . $CONTACT_TO . '.';
        }
    }
    if ($sent) {
        $form = array('name' => '', 'email' => '', 'phone' => '', 'subject' => '', 'message' => '');
    }
}
?>
