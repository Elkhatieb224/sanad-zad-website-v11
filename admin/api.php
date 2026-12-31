<?php
/* كل طلبات اللوحة بتعدّي من هنا. كل طلب بيغيّر حاجة لازم يكون من حد داخل، ومعاه الرمز السري للجلسة */
define('SZ', 1); require dirname(__DIR__) . '/app/lib.php';
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store'); header('X-Content-Type-Options: nosniff');
function out($v, $code = 200) { http_response_code($code); echo json_encode($v, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }
function bad($m, $code = 400, $x = []) { out(['ok' => false, 'error' => $m] + $x, $code); }
set_exception_handler(function ($e) { error_log('sanadzad: ' . $e->getMessage()); bad('حصل عطل على السيرفر. جرّب تاني، ولو اتكرر بصّ على سجل الأخطاء في الاستضافة.', 500); });

$a = isset($_GET['a']) && is_string($_GET['a']) ? $_GET['a'] : '';
$post = $_SERVER['REQUEST_METHOD'] === 'POST';
if ($post && !in_array($a, ['upload', 'chunk', 'import'], true)) { $in = json_decode(file_get_contents('php://input'), true); if (!is_array($in)) $in = []; } else $in = $_POST;
function str_in($k) { global $in; return isset($in[$k]) && is_string($in[$k]) ? $in[$k] : ''; }

if (!is_dir(SZ_DATA) || !is_writable(SZ_DATA)) bad('فولدر data مش بيقبل الكتابة. من مدير الملفات في الاستضافة، خلّي صلاحية فولدري data وuploads تبقى 755 (أو 775).', 500, ['code' => 'perm']);
sz_session();
if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(24));
$me = sz_user(); $users = sz_get('users', []); $fresh = !array_filter($users, function ($u) { return !empty($u['hash']); });

/* ---------- الدخول ---------- */
function tries($key, $max) { $t = sz_get('tries', []); $r = $t[$key] ?? [0, 0]; return $r[0] >= $max && time() - $r[1] < 900; }
function fail($keys) { sz_lock('tries', function () use ($keys) { $t = array_filter(sz_get('tries', []), function ($r) { return time() - $r[1] < 900; }); foreach ($keys as $k) { $r = $t[$k] ?? [0, 0]; $t[$k] = [$r[0] + 1, time()]; } sz_put('tries', $t); }); }
function ipk() { return 'i' . substr(hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . SZ_DATA), 0, 16); }
function enter($u) { session_regenerate_id(true); $_SESSION['uid'] = $u['id']; $_SESSION['stamp'] = $u['stamp']; $_SESSION['at'] = time(); $_SESSION['csrf'] = bin2hex(random_bytes(24)); }
function pass_ok($p, $user) { if (strlen($p) < 10) return 'الباسورد لازم 10 حروف أو أكتر.'; if (strlen($p) > 200) return 'الباسورد طويل زيادة.'; if (preg_match('/^(.)\1+$/u', $p) || preg_match('/^\d+$/', $p) && strlen($p) < 14 || ($user !== '' && stripos($p, $user) !== false)) return 'الباسورد ده سهل التخمين. خلّيه جملة أو خليط حروف وأرقام.'; return ''; }
function uname($u) { return preg_match('/^[a-z0-9][a-z0-9._\-]{2,29}$/', $u) ? '' : 'اسم الدخول: 3 حروف أو أكتر، إنجليزي صغير وأرقام بس.'; }
function pub($u) { return ['id' => $u['id'], 'name' => $u['name'], 'user' => $u['user'] ?? '', 'active' => !empty($u['hash']), 'last' => $u['last'] ?? null]; }
function hello($u) { return ['ok' => true, 'in' => (bool)$u, 'csrf' => $_SESSION['csrf'], 'me' => $u ? pub($u) : null]; }

if ($a === 'state') { $j = null; if (isset($_GET['join']) && is_string($_GET['join'])) foreach ($users as $u) if (!empty($u['inv']) && hash_equals($u['inv'], hash('sha256', $_GET['join'])) && $u['invt'] > time()) $j = ['name' => $u['name'], 'user' => $u['user'] ?? '']; out(hello($me) + ['setup' => $fresh, 'join' => $j]); }
if (!$post && !in_array($a, ['load', 'history', 'stats', 'backup', 'version'], true)) bad('طلب مش معروف.', 404);
if ($post && !hash_equals($_SESSION['csrf'], $_SERVER['HTTP_X_CSRF'] ?? '')) bad('الجلسة اتجددت. جرّب تاني.', 403, ['code' => 'csrf', 'csrf' => $_SESSION['csrf']]);

if ($a === 'setup') {
    if (!$fresh) bad('اللوحة متفعّلة قبل كده. ادخل بحسابك.', 403);
    if (tries(ipk(), 8)) bad('محاولات كتير. استنى ربع ساعة.', 429);
    $code = is_file(SZ_DATA . '/setup.php') ? (sz_get('setup', [])['code'] ?? '') : '';
    if ($code === '' || !hash_equals($code, hash('sha256', strtoupper(preg_replace('/[^A-Za-z0-9]/', '', str_in('code')))))) { fail([ipk()]); bad('كود التفعيل مش مظبوط. هتلاقيه في ملف «اقراني الأول».'); }
    $u = strtolower(trim(str_in('user'))); $n = sz_str(str_in('name'), 40); if ($n === '') bad('اكتب اسمك.'); if ($e = uname($u)) bad($e); if ($e = pass_ok(str_in('pass'), $u)) bad($e);
    $r = ['id' => 'u' . bin2hex(random_bytes(5)), 'name' => $n, 'user' => $u, 'hash' => password_hash(str_in('pass'), PASSWORD_DEFAULT), 'stamp' => bin2hex(random_bytes(12)), 'last' => time()];
    sz_lock('users', function () use ($r) { if (array_filter(sz_get('users', []), function ($u) { return !empty($u['hash']); })) bad('اللوحة متفعّلة قبل كده. ادخل بحسابك.', 403); if (!sz_put('users', [$r])) bad('الحفظ منفعش. راجع صلاحية فولدر data.', 500); });
    enter($r); out(hello($r));
}
if ($a === 'login') {
    $u = strtolower(trim(str_in('user'))); $k = 'n' . substr(hash('sha256', $u), 0, 16);
    if (tries(ipk(), 8) || tries($k, 25)) bad('محاولات كتير. استنى ربع ساعة وجرّب تاني.', 429);
    $f = null; foreach ($users as $x) if (($x['user'] ?? '') === $u && !empty($x['hash'])) $f = $x;
    $ok = password_verify(str_in('pass'), $f ? $f['hash'] : '$2y$10$2D/clVBAjDm1soQpZovZxOjuoKndMOpdEaAZBRR1IyY7aHiDwYWc2');
    if (!$f || !$ok) { fail([ipk(), $k]); usleep(random_int(150000, 400000)); bad('اسم الدخول أو الباسورد مش مظبوط.', 401); }
    sz_lock('users', function () use ($f) { $l = sz_get('users', []); foreach ($l as &$x) if ($x['id'] === $f['id']) $x['last'] = time(); unset($x); sz_put('users', $l); });
    enter($f); out(hello($f));
}
if ($a === 'join') {
    if (tries(ipk(), 8)) bad('محاولات كتير. استنى ربع ساعة.', 429);
    $u = strtolower(trim(str_in('user'))); if ($e = uname($u)) bad($e); if ($e = pass_ok(str_in('pass'), $u)) bad($e); $h = hash('sha256', str_in('token'));
    $r = sz_lock('users', function () use ($u, $h) { $l = sz_get('users', []); $r = null; foreach ($l as $x) if (($x['user'] ?? '') === $u && !(isset($x['inv']) && hash_equals($x['inv'], $h))) bad('اسم الدخول ده مستخدم. اختار غيره.');
        foreach ($l as &$x) if (!empty($x['inv']) && hash_equals($x['inv'], $h) && $x['invt'] > time()) { $x['user'] = $u; $x['hash'] = password_hash(str_in('pass'), PASSWORD_DEFAULT); $x['stamp'] = bin2hex(random_bytes(12)); $x['last'] = time(); unset($x['inv'], $x['invt']); $r = $x; } unset($x);
        if ($r) sz_put('users', $l); return $r; });
    if (!$r) { fail([ipk()]); bad('اللينك ده خلص أو اتستخدم. اطلب لينك جديد.'); } enter($r); out(hello($r));
}
if (!$me) bad('لازم تدخل بحسابك الأول.', 401, ['code' => 'login']);
if ($a === 'logout') { $_SESSION = []; session_regenerate_id(true); $_SESSION['csrf'] = bin2hex(random_bytes(24)); out(hello(null)); }

/* ---------- النسخ ---------- */
function vers_add($full, $sec, $note, $me) {
    $id = date('Ymd-His') . '-' . bin2hex(random_bytes(2)); $body = json_encode($full, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    $z = function_exists('gzencode') ? 'z' . gzencode($body, 6) : 'j' . $body; if (!sz_put_raw('ver/' . $id, $z)) return null;
    $ix = sz_get('ver/index', []); array_unshift($ix, ['id' => $id, 't' => time(), 'u' => $me['name'], 's' => $sec, 'n' => $note]);
    foreach (array_slice($ix, 300) as $o) @unlink(SZ_DATA . '/ver/' . $o['id'] . '.php'); $ix = array_slice($ix, 0, 300); sz_put('ver/index', $ix); return $id;
}
function vers_get($id) {
    if ($id === 'seed') return sz_seed(); if (!preg_match('/^\d{8}-\d{6}-[0-9a-f]{4}$/', $id)) return null; $s = @file_get_contents(SZ_DATA . '/ver/' . $id . '.php'); if (!$s) return null;
    $s = substr($s, strlen(SZ_GUARD)); $s = $s[0] === 'z' ? gzdecode(substr($s, 1)) : substr($s, 1); return json_decode($s, true);
}
function revs() { $r = sz_get('rev', []); foreach (array_keys(sz_schema()) as $k) $r[$k] = $r[$k] ?? 0; return $r; }
function put_content($set, $sec, $note, $me) {
    $s = sz_get('content', []); foreach ($set as $k => $v) $s[$k] = $v; if (!sz_put('content', $s)) bad('الحفظ منفعش. غالبًا المساحة خلصت أو فولدر data مقفول.', 500);
    $r = revs(); foreach ($set as $k => $v) $r[$k] = ($r[$k] ?? 0) + 1; sz_put('rev', $r); return [$r, vers_add(sz_content(), $sec, $note, $me)];
}
function bytes($v) { $n = (float)$v; $u = strtolower(substr(trim((string)$v), -1)); return (int)($n * ($u === 'g' ? 1 << 30 : ($u === 'm' ? 1 << 20 : ($u === 'k' ? 1024 : 1)))); }

if ($a === 'load') {
    $up = min(array_filter([bytes(ini_get('upload_max_filesize')), bytes(ini_get('post_max_size')) ?: PHP_INT_MAX]));
    out(['ok' => true, 'content' => sz_json(sz_content()), 'seed' => ['texts' => sz_seed()['texts']], 'rev' => revs(), 'strings' => json_decode(file_get_contents(SZ_ROOT . '/app/strings.json'), true), 'users' => array_map('pub', $users), 'me' => pub($me), 'csrf' => $_SESSION['csrf'], 'sys' => ['v' => SZ_V, 'php' => PHP_VERSION, 'up' => $up, 'gd' => function_exists('imagewebp'), 'zip' => class_exists('ZipArchive'), 'upw' => is_dir(SZ_UP) && is_writable(SZ_UP), 'https' => sz_https()]]);
}
if ($a === 'save') {
    $set = isset($in['set']) && is_array($in['set']) ? $in['set'] : []; $rev = isset($in['rev']) && is_array($in['rev']) ? $in['rev'] : []; if (!$set) bad('مفيش حاجة تتحفظ.');
    $clean = []; foreach ($set as $k => $v) { list($c, $e) = sz_check($k, $v); if ($e) bad($e, 422, ['section' => $k]); $clean[$k] = $c; }
    out(sz_lock('content', function () use ($clean, $rev, $me) {
        $r = revs(); foreach ($clean as $k => $v) if ((int)($rev[$k] ?? -1) !== (int)$r[$k]) { $ix = sz_get('ver/index', []); $who = ''; foreach ($ix as $x) if (in_array($k, explode(',', $x['s']), true) || $x['s'] === '*') { $who = $x['u']; break; } bad('حد تاني عدّل القسم ده وإنت فاتحه' . ($who ? ' (' . $who . ')' : '') . '. حمّل آخر نسخة الأول، عشان محدش يمسح شغل التاني.', 409, ['code' => 'conflict', 'section' => $k]); }
        list($nr, $id) = put_content($clean, implode(',', array_keys($clean)), sz_str(str_in('note'), 300), $me); $c = sz_json(sz_content()); return ['ok' => true, 'rev' => $nr, 'ver' => $id, 'set' => array_intersect_key($c, $clean)];
    }));
}
if ($a === 'preview') { $set = isset($in['set']) && is_array($in['set']) ? $in['set'] : []; $o = []; foreach ($set as $k => $v) { list($c, $e) = sz_check($k, $v); if ($e) bad($e, 422, ['section' => $k]); $o[$k] = $c; } sz_put('draft-' . $me['id'], $o ?: new stdClass); out(['ok' => true]); }
if ($a === 'history') out(['ok' => true, 'list' => sz_get('ver/index', [])]);
if ($a === 'restore') {
    $v = vers_get(str_in('id')); if (!$v) bad('النسخة دي مش موجودة.'); $only = str_in('section'); $secs = $only !== '' ? array_filter(explode(',', $only)) : array_keys(sz_schema()); $set = [];
    foreach ($secs as $k) if (array_key_exists($k, $v)) { list($c, $e) = sz_check($k, $v[$k]); if (!$e) $set[$k] = $c; } if (!$set) bad('مفيش حاجة ترجع.');
    out(sz_lock('content', function () use ($set, $only, $me) { list($r) = put_content($set, $only !== '' ? $only : '*', 'رجوع لنسخة ' . (str_in('id') === 'seed' ? 'الموقع الأصلية' : 'قديمة: ' . sz_str(str_in('label'), 60)), $me); return ['ok' => true, 'rev' => $r, 'content' => sz_json(sz_content())]; }));
}

/* ---------- الملفات ---------- */
function up_name($ext) { if (!is_dir(SZ_UP) && !@mkdir(SZ_UP, 0755, true)) bad('فولدر uploads مش موجود.', 500); return date('ymd') . '-' . bin2hex(random_bytes(6)) . '.' . $ext; }
function up_err($c) { return $c === UPLOAD_ERR_INI_SIZE || $c === UPLOAD_ERR_FORM_SIZE ? 'الصورة أكبر من اللي الاستضافة بتسمح بيه (' . ini_get('upload_max_filesize') . ').' : 'الرفع وقف في النص. جرّب تاني.'; }
/* الصورة بتتفتح وتتحفظ من الأول، فأي حاجة مستخبية جوّاها بتروح */
function img_store($tmp) {
    $i = @getimagesize($tmp); $ok = [IMAGETYPE_WEBP => 'webp', IMAGETYPE_PNG => 'png', IMAGETYPE_JPEG => 'jpg']; if (!$i || !isset($ok[$i[2]]) || $i[0] < 8 || $i[1] < 8) return null; if ($i[0] > 6000 || $i[1] > 6000) return null;
    $fn = [IMAGETYPE_WEBP => 'imagecreatefromwebp', IMAGETYPE_PNG => 'imagecreatefrompng', IMAGETYPE_JPEG => 'imagecreatefromjpeg'][$i[2]]; $ext = $ok[$i[2]]; $raw = file_get_contents($tmp);
    if (function_exists($fn) && ($ext === 'jpg' || function_exists('imagewebp')) && ($g = @$fn($tmp))) {
        if ($ext === 'jpg') { $n = up_name('jpg'); $r = imagejpeg($g, SZ_UP . '/' . $n, 90); } else { if (!imageistruecolor($g)) imagepalettetotruecolor($g); imagealphablending($g, false); imagesavealpha($g, true); $n = up_name('webp'); $r = imagewebp($g, SZ_UP . '/' . $n, 90); }
        if (PHP_VERSION_ID < 80000) imagedestroy($g); return $r ? [$n, $i[0], $i[1]] : null;
    }
    if (preg_match('/<\?(php|=)|<script/i', $raw)) return null; $n = up_name($ext); return @file_put_contents(SZ_UP . '/' . $n, $raw) ? [$n, $i[0], $i[1]] : null;
}
function vid_ok($f) { $h = @fopen($f, 'rb'); if (!$h) return false; $b = fread($h, 12); fclose($h); return strlen($b) === 12 && substr($b, 4, 4) === 'ftyp'; }
if ($a === 'upload') {
    $f = $_FILES['f'] ?? null; if (!$f || !is_string($f['tmp_name'] ?? null)) bad('الصورة أكبر من اللي الاستضافة بتسمح بيه، أو موصلتش.'); if ($f['error']) bad(up_err($f['error'])); if (!is_uploaded_file($f['tmp_name'])) bad('ملف مش مظبوط.');
    if ($f['size'] > 15 << 20) bad('الصورة أكبر من 15 ميجا.'); $r = img_store($f['tmp_name']); if (!$r) bad('الملف ده مش صورة مظبوطة. المسموح: PNG وJPG وWebP.'); out(['ok' => true, 'path' => 'uploads/' . $r[0], 'w' => $r[1], 'h' => $r[2]]);
}
if ($a === 'chunk') {                                // الفيديو بيترفع حتت صغيرة، فحد الرفع في الاستضافة مش بيوقفه
    $id = str_in('id'); $n = (int)($in['n'] ?? -1); $tot = (int)($in['tot'] ?? 0); if (!preg_match('/^[a-f0-9]{16}$/', $id) || $n < 0 || $tot < 1 || $n >= $tot || $tot > 200) bad('رفع مش مظبوط.');
    $f = $_FILES['f'] ?? null; if (!$f || $f['error'] || !is_uploaded_file($f['tmp_name'])) bad($f ? up_err($f['error']) : 'الحتة دي موصلتش. جرّب تاني.');
    $d = SZ_DATA . '/tmp'; if (!is_dir($d)) @mkdir($d, 0700, true); foreach (glob($d . '/*.part') ?: [] as $o) if (filemtime($o) < time() - 7200) @unlink($o); $p = $d . '/' . $me['id'] . '-' . $id . '.part';
    if ($n === 0) @unlink($p); elseif (!is_file($p)) bad('الرفع اتقطع. ابدأ من الأول.'); file_put_contents($p, file_get_contents($f['tmp_name']), FILE_APPEND); clearstatcache(); if (filesize($p) > 60 << 20) { @unlink($p); bad('الفيديو أكبر من 60 ميجا.'); }
    if ($n === 0 && !vid_ok($p)) { @unlink($p); bad('الفيديو لازم يكون MP4.'); } if ($n < $tot - 1) out(['ok' => true]); $nm = up_name('mp4'); if (!@rename($p, SZ_UP . '/' . $nm)) bad('الحفظ منفعش. راجع صلاحية فولدر uploads.', 500); @chmod(SZ_UP . '/' . $nm, 0644); out(['ok' => true, 'path' => 'uploads/' . $nm]);
}

/* ---------- نسخة كاملة تنزل على الجهاز ---------- */
if ($a === 'backup') {
    $j = json_encode(['sanadzad' => 1, 'v' => SZ_V, 't' => date('c'), 'content' => sz_json(sz_content())], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT); $n = 'sanad-zad-backup-' . date('Y-m-d-Hi');
    if (class_exists('ZipArchive')) { $t = tempnam(SZ_DATA, 'bk'); $z = new ZipArchive; $z->open($t, ZipArchive::OVERWRITE); $z->addFromString('content.json', $j); foreach (glob(SZ_UP . '/*.{webp,png,jpg,mp4}', GLOB_BRACE) ?: [] as $f) { $z->addFile($f, 'uploads/' . basename($f)); $z->setCompressionName('uploads/' . basename($f), ZipArchive::CM_STORE); } $z->close(); header('Content-Type: application/zip'); header('Content-Disposition: attachment; filename="' . $n . '.zip"'); header('Content-Length: ' . filesize($t)); readfile($t); @unlink($t); exit; }
    header('Content-Disposition: attachment; filename="' . $n . '.json"'); echo $j; exit;
}
if ($a === 'import') {
    $f = $_FILES['f'] ?? null; if (!$f) bad('الملف أكبر من اللي الاستضافة بتسمح بيه (' . ini_get('post_max_size') . ').'); if ($f['error']) bad(up_err($f['error'])); if (!is_uploaded_file($f['tmp_name'])) bad('ملف مش مظبوط.'); $j = null; $files = 0;
    if (substr($f['name'], -5) === '.json') $j = file_get_contents($f['tmp_name']);
    elseif (class_exists('ZipArchive')) { $z = new ZipArchive; if ($z->open($f['tmp_name']) !== true) bad('الملف مش نسخة سليمة.'); $j = $z->getFromName('content.json'); $d = json_decode((string)$j, true); if (empty($d['sanadzad'])) bad('الملف ده مش نسخة من لوحة سند زاد.');
        for ($i = 0; $i < $z->numFiles && $i < 5000; $i++) { $s = $z->statIndex($i); if (!preg_match('~^uploads/([A-Za-z0-9_\-]+\.(webp|png|jpg|mp4))$~', $s['name'], $m) || is_file(SZ_UP . '/' . $m[1]) || $s['size'] > 60 << 20) continue; $t = tempnam(SZ_DATA, 'im'); file_put_contents($t, $z->getFromIndex($i)); $g = $m[2] === 'mp4' ? vid_ok($t) : (@getimagesize($t) && !preg_match('/<\?(php|=)|<script/i', file_get_contents($t))); if ($g && @rename($t, SZ_UP . '/' . $m[1])) { @chmod(SZ_UP . '/' . $m[1], 0644); $files++; } else @unlink($t); } }
    else bad('الاستضافة مفيهاش ZIP. ارفع ملف content.json من جوّه النسخة.');
    $d = json_decode((string)$j, true); if (empty($d['sanadzad']) || !is_array($d['content'] ?? null)) bad('الملف ده مش نسخة من لوحة سند زاد.'); $set = []; foreach (array_keys(sz_schema()) as $k) if (array_key_exists($k, $d['content'])) { list($c, $e) = sz_check($k, $d['content'][$k]); if ($e) bad($e); $set[$k] = $c; }
    if (!$set) bad('النسخة فاضية.'); out(sz_lock('content', function () use ($set, $me, $files) { list($r) = put_content($set, '*', 'رفع نسخة من الجهاز', $me); return ['ok' => true, 'rev' => $r, 'files' => $files, 'content' => sz_json(sz_content())]; }));
}

/* ---------- الأرقام ---------- */
if ($a === 'stats') { $n = max(1, min(365, (int)($_GET['days'] ?? 30))); $o = []; $c = []; for ($i = $n - 1; $i >= 0; $i--) { $d = date('Y-m-d', strtotime("-$i day")); $m = substr($d, 0, 7); if (!isset($c[$m])) $c[$m] = sz_get('stats/' . $m, []); $o[] = ['d' => $d] + ($c[$m][$d] ?? ['v' => 0, 'u' => 0, 'w' => 0, 'm' => 0, 'en' => 0, 's' => [], 'p' => [], 'r' => []]); } out(['ok' => true, 'days' => $o]); }

/* ---------- الحسابات ---------- */
if ($a === 'invite') { $id = str_in('id'); $n = sz_str(str_in('name'), 40); $tk = bin2hex(random_bytes(20)); if ($id === '' && $n === '') bad('اكتب الاسم.');
    $l = sz_lock('users', function () use ($id, $n, $tk) { $l = sz_get('users', []); $h = ['inv' => hash('sha256', $tk), 'invt' => time() + 3 * 86400]; if ($id === '') { if (count($l) >= 10) bad('أقصى عدد 10 حسابات.'); $l[] = ['id' => 'u' . bin2hex(random_bytes(5)), 'name' => $n, 'stamp' => ''] + $h; } else { $ok = false; foreach ($l as &$x) if ($x['id'] === $id) { $x = $h + $x; $ok = true; } unset($x); if (!$ok) bad('الحساب مش موجود.'); } sz_put('users', $l); return $l; }); out(['ok' => true, 'token' => $tk, 'users' => array_map('pub', $l)]); }
if ($a === 'drop') { $id = str_in('id'); if ($id === $me['id']) bad('مينفعش تمسح حسابك وإنت داخل بيه.'); $l = sz_lock('users', function () use ($id) { $l = array_values(array_filter(sz_get('users', []), function ($x) use ($id) { return $x['id'] !== $id; })); sz_put('users', $l); return $l; }); out(['ok' => true, 'users' => array_map('pub', $l)]); }
if ($a === 'pass') { if (tries(ipk(), 8)) bad('محاولات كتير. استنى ربع ساعة.', 429); if (!password_verify(str_in('old'), $me['hash'])) { fail([ipk()]); bad('الباسورد الحالي مش مظبوط.'); } if ($e = pass_ok(str_in('pass'), $me['user'])) bad($e); $u = sz_lock('users', function () use ($me) { $l = sz_get('users', []); $u = null; foreach ($l as &$x) if ($x['id'] === $me['id']) { $x['hash'] = password_hash(str_in('pass'), PASSWORD_DEFAULT); $x['stamp'] = bin2hex(random_bytes(12)); $u = $x; } unset($x); sz_put('users', $l); return $u; }); enter($u); out(hello($u)); }
bad('طلب مش معروف.', 404);
