<?php
/* عداد بسيط: عدد بس، من غير كوكيز ومن غير حفظ أي بيانات عن الزائر */
define('SZ', 1); require __DIR__ . '/app/lib.php';
http_response_code(204); header('Cache-Control: no-store');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') exit;
$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
if ($ua === '' || preg_match('/bot|crawl|spider|slurp|preview|facebookexternal|headless|curl|wget|python|monitor/i', $ua)) exit;
if (!empty($_COOKIE['szadm']) && sz_user()) exit;   // شغل الفريق على الموقع مش بيتحسب
if (session_status() === PHP_SESSION_ACTIVE) session_write_close();
$k = $_POST['k'] ?? ''; $id = $_POST['id'] ?? ''; if (!is_string($k) || !is_string($id) || !in_array($k, ['v', 's', 'p', 'w'], true)) exit;
$c = sz_content(); $ok = $k === 'v' || $k === 'w';
if ($k === 's') foreach ($c['services'] as $g) foreach ($g['items'] as $s) if ($s['id'] === $id) $ok = true;
if ($k === 'p') foreach ($c['projects'] as $p) if ($p['id'] === $id) $ok = true;
if (!$ok) exit;
$day = date('Y-m-d');
sz_lock('stats', function () use ($k, $id, $day, $ua, $c) {
    /* بصمة اليوم: مخلوطة بمفتاح بيتغيّر كل يوم وبيتمسح، فمينفعش ترجع لحد */
    $t = sz_get('stats/today', []); if (($t['d'] ?? '') !== $day) $t = ['d' => $day, 'k' => bin2hex(random_bytes(16)), 'u' => []];
    $h = substr(hash_hmac('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . $ua, $t['k']), 0, 12); $new = !isset($t['u'][$h]); $did = $t['u'][$h] ?? '';
    $tag = $k === 'v' ? '' : ($k === 'w' ? 'w' : $k . $id);
    if ($k === 'v' && substr_count($did, 'v,') >= 30) return;                  // نفس الجهاز بيعيد التحميل كتير
    if ($tag !== '' && strpos(',' . $did, ',' . $tag . ',') !== false) return;  // نفس الزائر مرة واحدة في اليوم لكل حاجة
    if (count($t['u']) > 50000) return;
    $m = 'stats/' . substr($day, 0, 7); $S = sz_get($m, []); $D = $S[$day] ?? ['v' => 0, 'u' => 0, 'w' => 0, 'm' => 0, 'en' => 0, 's' => [], 'p' => [], 'r' => []];
    if ($new) { $D['u']++; if (($_POST['m'] ?? '') === '1') $D['m']++; if (($_POST['l'] ?? '') === 'en') $D['en']++; $r = $_POST['r'] ?? ''; foreach ($c['regions'] as $x) if ($x['id'] === $r) $D['r'][$r] = ($D['r'][$r] ?? 0) + 1; }
    if ($k === 'v') $D['v']++; elseif ($k === 'w') $D['w']++; else $D[$k][$id] = ($D[$k][$id] ?? 0) + 1;
    $t['u'][$h] = $did . ($k === 'v' ? 'v' : $tag) . ','; $S[$day] = $D;
    sz_put('stats/today', $t); sz_put($m, $S);
});
