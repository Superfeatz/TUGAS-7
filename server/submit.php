<?php
// server/submit.php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode([
    'success' => false,
    'message' => 'Method Not Allowed. Gunakan POST.'
  ]);
  exit;
}

// Ambil data POST (x-www-form-urlencoded)
$nama  = isset($_POST['nama'])  ? trim($_POST['nama'])  : '';
$email = isset($_POST['email']) ? trim($_POST['email']) : '';
$pesan = isset($_POST['pesan']) ? trim($_POST['pesan']) : '';

// Validasi minimal
if ($nama === '' || $email === '' || $pesan === '') {
  http_response_code(422);
  echo json_encode([
    'success' => false,
    'message' => 'Semua field wajib diisi.'
  ]);
  exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(422);
  echo json_encode([
    'success' => false,
    'message' => 'Format email tidak valid.'
  ]);
  exit;
}

// Simpan ke file
$saveDir = __DIR__ . '/_inbox';
if (!is_dir($saveDir)) { mkdir($saveDir, 0777, true); }
$record = date('c') . " | $nama | $email | " . preg_replace("/\r|\n/", " ", $pesan) . PHP_EOL;
file_put_contents($saveDir . '/messages.log', $record, FILE_APPEND);

// Respon sukses
echo json_encode([
  'success' => true,
  'message' => 'Pesan berhasil diterima. Terima kasih, ' . htmlspecialchars($nama) . '!'
]);
