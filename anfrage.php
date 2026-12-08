<?php
/* Anfrageformular – nimmt Anfragen der Website entgegen und schickt sie per E-Mail.
   Keine Datenbank, keine Speicherung der Inhalte. Nur eine anonyme Zählung pro IP
   (gehasht, 1 Stunde) gegen Spam. */
declare(strict_types=1);

const RECIPIENT = 'jagdschule-Nordoberpfalz@web.de, lukasude01@gmail.com';
const SITE_HOST = 'jagdschule-nordoberpfalz.com';
const MAX_PER_HOUR = 10;
const TOPICS = ['Jagdkurs (Jagdschein)', 'Jagdaufseher-Lehrgang', 'Fallenkurs', 'Einzelunterricht',
  'Hundemeute für Drückjagd', 'Drückjagdplanung', 'Maisjagd', 'Hundeausbildung', 'Falknerkurs',
  'Erste Hilfe am Hund', 'Sonstiges'];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function out(int $code, bool $ok): void { http_response_code($code); echo json_encode(['ok' => $ok]); exit; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Allow: POST'); out(405, false); }

// Nur Anfragen von der eigenen Website (Schutz gegen fremde Formulare)
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
  $h = parse_url($origin, PHP_URL_HOST) ?: '';
  if ($h !== SITE_HOST && $h !== 'www.' . SITE_HOST) out(403, false);
}

// Größenbegrenzung
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 10000) out(413, false);

$f = fn(string $k, int $max): string => mb_substr(trim(str_replace(["\r", "\0"], '', (string)($_POST[$k] ?? ''))), 0, $max);

// Spamschutz: verstecktes Feld muss leer sein, Formular nicht schneller als 3 s ausgefüllt
if ($f('website', 200) !== '') out(200, true);
$t = (int)($_POST['t'] ?? 0);
if ($t > 0 && (int)(microtime(true) * 1000) - $t < 3000) out(200, true);

// Rate Limit pro IP (nur Hash gespeichert)
$dir = sys_get_temp_dir() . '/jsn-rl';
if (!is_dir($dir)) @mkdir($dir, 0700, true);
$key = $dir . '/' . hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . date('YmdH'));
$n = is_file($key) ? (int)file_get_contents($key) : 0;
if ($n >= MAX_PER_HOUR) out(429, false);
@file_put_contents($key, (string)($n + 1), LOCK_EX);
foreach (glob($dir . '/*') ?: [] as $old) { if (filemtime($old) < time() - 7200) @unlink($old); }

// Serverseitige Prüfung
$topic   = $f('topic', 60);
$name    = str_replace("\n", ' ', $f('name', 120));
$contact = str_replace("\n", ' ', $f('contact', 160));
$date    = $f('date', 10);
$place   = str_replace("\n", ' ', $f('place', 120));
$msg     = $f('msg', 2000);
$consent = ($_POST['consent'] ?? '') === '1';
$ws = [];
foreach (['waffe' => 'Waffe', 'kaliber' => 'Kaliber', 'lauf' => 'Lauflänge', 'muni' => 'Munition', 'zf' => 'Zielfernrohr'] as $k => $label) {
  $v = str_replace("\n", ' ', $f($k, 120));
  if ($v !== '') $ws[] = str_pad($label . ':', 14) . $v;
}
if (($_POST['leihwaffe'] ?? '') === '1') $ws[] = 'Leihwaffe:    gewünscht (gegen Aufpreis)';
if (($_POST['zusatztag'] ?? '') === '1') $ws[] = 'Zusatztag:    in Italien einen Tag länger';
if (($_POST['einzeltraining'] ?? '') === '1') $ws[] = 'Einzeltraining mit Fabian: gewünscht';

$isMail  = filter_var($contact, FILTER_VALIDATE_EMAIL) !== false;
$isPhone = (bool)preg_match('/^[+\d][\d\s\/()-]{5,}$/', $contact);
if (!in_array($topic, TOPICS, true) || $name === '' || (!$isMail && !$isPhone) || !$consent) out(422, false);
if ($date !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) $date = '';

// E-Mail
$lines = [
  'Neue Anfrage über jagdschule-nordoberpfalz.com',
  '',
  'Thema:    ' . $topic,
  'Name:     ' . $name,
  'Kontakt:  ' . $contact,
];
if ($date !== '')  $lines[] = 'Jagdtermin: ' . $date;
if ($place !== '') $lines[] = 'Revier/Ort: ' . $place;
if ($ws) { $lines[] = ''; $lines[] = 'Angaben zur Waffe:'; foreach ($ws as $w) $lines[] = $w; }
if ($msg !== '')   { $lines[] = ''; $lines[] = 'Nachricht:'; $lines[] = $msg; }
$lines[] = '';
$lines[] = 'Datenschutzhinweis bestätigt: ja';
$lines[] = 'Eingegangen: ' . date('d.m.Y H:i');

if ($isMail) { $lines[] = ''; $lines[] = 'Antwort bitte direkt an: ' . $contact; }

// Versand über die Hostinger Mail API. Token und Postfach-ID liegen nur auf dem Server
// in mail-config.php (nicht im Repository).
$cfgFile = __DIR__ . '/mail-config.php';
if (!is_file($cfgFile)) out(500, false);
$cfg = require $cfgFile;

$payload = json_encode([
  'to' => array_map('trim', explode(',', RECIPIENT)),
  'subject' => 'Anfrage: ' . $topic . ' – ' . $name,
  'text' => implode("\n", $lines),
  'displayName' => 'Jagdschule Nordoberpfalz – Website',
], JSON_UNESCAPED_UNICODE);

$ch = curl_init('https://api.mail.hostinger.com/api/v1/mailboxes/' . rawurlencode($cfg['mailbox']) . '/send');
curl_setopt_array($ch, [
  CURLOPT_POST => true,
  CURLOPT_POSTFIELDS => $payload,
  CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $cfg['token'], 'Content-Type: application/json', 'Accept: application/json'],
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_TIMEOUT => 15,
  CURLOPT_CONNECTTIMEOUT => 5,
]);
curl_exec($ch);
$code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);
$sent = $code >= 200 && $code < 300;
if (!$sent) error_log('anfrage.php: Mail API antwortete mit HTTP ' . $code);
out($sent ? 200 : 500, $sent);
