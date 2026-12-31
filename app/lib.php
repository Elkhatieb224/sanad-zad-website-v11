<?php
/* قلب الموقع: قراية المحتوى وحفظه. شغّال على PHP 7.4 وأحدث، ومن غير قاعدة بيانات. */
if (!defined('SZ')) { http_response_code(404); exit; }
define('SZ_V', '11.0');
define('SZ_ROOT', dirname(__DIR__));
define('SZ_DATA', SZ_ROOT . '/data');
define('SZ_UP', SZ_ROOT . '/uploads');
/* أول سطر في كل ملف بيانات. لو حد فتح الملف من المتصفح، مش هيشوف حاجة */
define('SZ_GUARD', "<?php http_response_code(404); exit; ?>\n");
date_default_timezone_set('Africa/Cairo');

function sz_get($name, $def = null) {
    $f = SZ_DATA . '/' . $name . '.php';
    if (!is_file($f)) return $def;
    $s = @file_get_contents($f);
    if ($s === false || strncmp($s, SZ_GUARD, strlen(SZ_GUARD)) !== 0) return $def;
    $v = json_decode(substr($s, strlen(SZ_GUARD)), true);
    return $v === null ? $def : $v;
}
function sz_put_raw($name, $body) {
    $f = SZ_DATA . '/' . $name . '.php'; $d = dirname($f);
    if (!is_dir($d) && !@mkdir($d, 0755, true)) return false;
    $t = $f . '.' . bin2hex(random_bytes(4)) . '.tmp';
    $n = SZ_GUARD . $body;
    if (@file_put_contents($t, $n) !== strlen($n)) { @unlink($t); return false; }
    if (!@rename($t, $f)) { @unlink($t); return false; }
    return true;
}
function sz_put($name, $v) {
    $j = json_encode($v, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    return $j === false ? false : sz_put_raw($name, $j);
}
/* قفل: مفيش حفظين في نفس اللحظة */
function sz_lock($name, $fn) {
    if (!is_dir(SZ_DATA)) @mkdir(SZ_DATA, 0755, true);
    $h = @fopen(SZ_DATA . '/' . $name . '.lock', 'c');
    if (!$h) return $fn();
    flock($h, LOCK_EX);
    try { return $fn(); } finally { flock($h, LOCK_UN); fclose($h); }
}
function sz_seed() {
    static $s = null;
    if ($s === null) $s = json_decode(file_get_contents(__DIR__ . '/seed.json'), true);
    return $s;
}
/* المحتوى الشغّال: الأصلي، وفوقه اللي اتعدّل */
function sz_content($over = null) {
    $c = sz_seed(); $s = sz_get('content', []);
    foreach ([$s, $over ?: []] as $x) foreach ($x as $k => $v) if (array_key_exists($k, $c)) $c[$k] = $k === 'texts' ? array_merge($c[$k], $v) : $v;
    return $c;
}
function sz_h($s) { return htmlspecialchars((string)$s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
function sz_https() { return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https') || (isset($_SERVER['SERVER_PORT']) && $_SERVER['SERVER_PORT'] == 443); }
function sz_session($start = true) {
    if (session_status() === PHP_SESSION_ACTIVE) return true;
    if (!$start && empty($_COOKIE['szadm'])) return false;
    $d = SZ_DATA . '/sess'; if (!is_dir($d)) @mkdir($d, 0700, true);
    if (is_dir($d) && is_writable($d)) session_save_path($d);
    ini_set('session.gc_maxlifetime', '43200'); ini_set('session.use_strict_mode', '1'); ini_set('session.use_only_cookies', '1'); ini_set('session.gc_probability', '1'); ini_set('session.gc_divisor', '100');
    session_name('szadm');
    session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'httponly' => true, 'secure' => sz_https(), 'samesite' => 'Lax']);
    return session_start();
}
/* المستخدم الداخل دلوقتي، أو null. لو الباسورد اتغيّر أو الحساب اتشال، الجلسات القديمة بتقف */
function sz_user() {
    if (!sz_session(false) || empty($_SESSION['uid'])) return null;
    if (time() - ($_SESSION['at'] ?? 0) > 43200) { $_SESSION = []; return null; }
    foreach (sz_get('users', []) as $u) if ($u['id'] === $_SESSION['uid'] && !empty($u['hash']) && hash_equals($u['stamp'], $_SESSION['stamp'] ?? '')) { $_SESSION['at'] = time(); return $u; }
    return null;
}

/* ---------- شكل كل قسم. أي حاجة مش مكتوبة هنا مش بتتحفظ ---------- */
function sz_schema() {
    $b = ['b', 200]; $B = ['b', 1500]; $id = ['id']; $im = ['img']; $on = ['bool']; $ids = ['list', $id, 60]; $box = ['box'];
    $links = ['links', ['ig', 'fb', 'be', 'li', 'tt', 'yt', 'x', 'sn', 'wa', 'web', 'play', 'app']];
    $phone = ['map', ['wa' => ['digits'], 'show' => ['s', 40], 'label' => $b]];
    return [
        'settings' => ['map', ['name' => $b, 'metaTitle' => $b, 'metaDesc' => ['b', 400], 'share' => $im, 'showPrices' => $on, 'phones' => ['map', ['eg' => $phone, 'sa' => $phone]], 'rename' => ['map', ['on' => $on, 'until' => ['date'], 'text' => ['b', 300]]], 'behance' => ['url'], 'social' => $links, 'nums' => ['list', ['tuple', [['s', 12], ['s', 60], ['s', 60]]], 4], 'gallery' => ['map', ['mode' => ['in', ['auto', 'on', 'off']], 'look' => ['in', ['grid', 'big', 'rail']]]]]],
        'regions' => ['list', ['map', ['id' => $id, 'n' => $b, 'd' => ['b', 300], 'cur' => ['in', ['eg', 'sa', 'us']], 'wa' => ['in', ['eg', 'sa']]]], 12],
        'usd' => ['num', 1, 10],
        'team' => ['map', ['main' => $id, 'list' => ['list', ['map', ['id' => $id, 'on' => $on, 'n' => $b, 'f' => ['b', 40], 't' => $b, 'd' => ['b', 600], 'partner' => $on, 'room' => ['int', 0, 5], 'c' => ['color'], 's' => $ids, 'img' => $im, 'face' => $im, 'r' => ['num', .15, 1.6], 'links' => $links]], 24]]],
        'projects' => ['list', ['map', ['id' => $id, 'on' => $on, 'n' => $b, 'k' => $b, 'h' => $b, 'd' => ['b', 700], 'sv' => $id, 'cat' => ['list', ['in', ['app', 'sys', 'brand', 'ads']], 4], 'c' => $id, 'logo' => $im, 'win' => $im, 'work' => $im, 'film' => ['vid'], 'links' => $links]], 300],
        'windows' => ['list', $id, 15],
        'services' => ['list', ['map', ['n' => $b, 'items' => ['list', ['map', ['id' => $id, 'on' => $on, 'icon' => ['icon'], 'n' => $b, 'd' => ['b', 600], 'get' => ['list', $b, 10], 'prj' => $id, 'eg' => ['price'], 'sa' => ['price'], 'inc' => ['b', 300], 'm' => $on, 'who' => $id, 'say' => ['b', 200], 'demo' => $id, 'img' => $im]], 40]]], 4],
        'packs' => ['list', ['map', ['n' => $b, 'tiers' => ['list', ['map', ['id' => $id, 'on' => $on, 'img' => $im, 'sample' => $on, 'by' => $b, 'n' => $b, 'h' => $b, 'w' => ['b', 300], 'eg' => ['price'], 'sa' => ['price'], 'm' => $on, 'best' => $on, 'sv' => $ids, 'q' => ['list', ['tuple', [['s', 12], ['s', 60], ['s', 60]]], 6], 'it' => ['list', $b, 14]]], 6]]], 8],
        'floors' => ['list', ['map', ['n' => $b, 'd' => ['b', 400], 'pan' => ['num', 0, 1344], 'crew' => ['list', ['map', ['id' => $id, 'box' => $box, 'say' => ['b', 200], 'img' => $im]], 12], 'sanad' => ['map', ['box' => $box, 'hi' => ['b', 200], 'say' => ['b', 200], 'end' => ['opt', ['b', 200]], 're' => ['opt', ['map', ['who' => $id, 'say' => ['b', 200]]]]]]]], 6],
        'own' => ['list', ['map', ['id' => $id, 'on' => $on, 'tv' => $on, 'n' => $b, 'k' => $b, 'd' => ['b', 500], 'st' => ['b', 60], 'c' => ['color'], 'logo' => $im, 'img' => $im, 'vid' => ['vid'], 'loop' => ['vid'], 'who' => $id, 'link' => ['url']]], 30],
        'steps' => ['list', ['map', ['icon' => ['icon'], 'n' => $b, 'd' => ['b', 400]]], 5],
        'build' => ['list', ['map', ['n' => $b, 'd' => ['b', 400], 'get' => $b, 'who' => $ids]], 6],
        'faq' => ['list', ['map', ['on' => $on, 'q' => ['b', 250], 'a' => $B]], 40],
        'quick' => ['list', ['map', ['n' => ['b', 60], 'sv' => $ids]], 12],
        'texts' => ['dict', '/^t\d{1,3}$/', $B],
        'ui' => ['dict', '/^.{1,1500}$/su', $B],
    ];
}
/* لازم يفضلوا بنفس العدد، عشان المبنى نفسه مبني عليهم */
function sz_fixed() { return ['services' => 4, 'floors' => 6, 'steps' => 5, 'build' => 6, 'windows' => 15]; }

function sz_str($v, $max) {
    if (is_int($v) || is_float($v)) $v = (string)$v;
    if (!is_string($v)) return '';
    $v = preg_replace('/[\x00-\x08\x0B-\x1F\x7F]/u', '', str_replace(["\r\n", "\r"], "\n", $v));
    if ($v === null) return '';
    /* الكلام بيتحط في الصفحة زي ما هو، فمفيش وسوم ولا علامات تنصيص مستقيمة */
    $v = str_replace(['<', '>'], '', $v);
    $v = preg_replace('/"([^"\n]*)"/u', '“$1”', $v); $v = str_replace('"', '”', $v);
    $v = trim(preg_replace('/[ \t]+/u', ' ', $v));
    return function_exists('mb_substr') ? mb_substr($v, 0, $max, 'UTF-8') : (preg_match('/^.{0,' . (int)$max . '}/su', $v, $m) ? $m[0] : '');
}
function sz_url($v) {
    if (!is_string($v)) return ''; $v = trim($v); if ($v === '') return '';
    if (!preg_match('~^[a-z][a-z0-9+.\-]*:~i', $v)) $v = 'https://' . ltrim($v, '/');
    return preg_match('~^https?://[^\s"\'<>`\\\\]{3,600}$~iu', $v) ? $v : '';
}
function sz_clean($v, $s) {
    switch ($s[0]) {
        case 'b': $a = is_array($v) ? array_values($v) : ['', '']; return [sz_str($a[0] ?? '', $s[1]), sz_str($a[1] ?? '', $s[1])];
        case 's': return sz_str($v, $s[1]);
        case 'bool': return (bool)$v;
        case 'int': return max($s[1], min($s[2], (int)$v));
        case 'num': return is_numeric($v) ? round(max($s[1], min($s[2], (float)$v)), 4) : $s[1];
        case 'price': return is_numeric($v) ? max(0, min(99999999, (int)$v)) : null;
        case 'digits': return substr(preg_replace('/\D/', '', is_string($v) ? $v : ''), 0, 15);
        case 'date': return is_string($v) && preg_match('/^\d{4}-\d\d-\d\d$/', $v) ? $v : '';
        case 'color': return is_string($v) && preg_match('/^#[0-9a-fA-F]{6}$/', $v) ? $v : '#8A5CFB';
        case 'in': return in_array($v, $s[1], true) ? $v : $s[1][0];
        case 'id': return is_string($v) && preg_match('/^[a-z0-9][a-z0-9_\-]{0,39}$/', $v) ? $v : '';
        case 'icon': return is_string($v) && preg_match('/^[a-z0-9][a-z0-9_\-]{0,39}$/', $v) ? $v : (sz_clean($v, ['img']) ?: 'consult');
        case 'img': return is_string($v) && preg_match('~^(?:uploads/[A-Za-z0-9_\-]+\.(?:webp|png|jpg)|img/[A-Za-z0-9_\-/]+\.(?:webp|png|jpg|svg))$~', $v) ? $v : '';
        case 'vid': return is_string($v) && preg_match('~^(?:uploads/[A-Za-z0-9_\-]+|img/[A-Za-z0-9_\-/]+)\.mp4$~', $v) ? $v : '';
        case 'url': return sz_url($v);
        case 'box': $a = is_array($v) ? array_values($v) : []; $o = []; for ($i = 0; $i < 4; $i++) $o[] = round(max($i < 2 ? -300 : 20, min(1500, is_numeric($a[$i] ?? null) ? (float)$a[$i] : 100)), 1); return $o;
        case 'opt': return $v === null ? null : sz_clean($v, $s[1]);
        case 'tuple': $a = is_array($v) ? array_values($v) : []; $o = []; foreach ($s[1] as $i => $x) $o[] = sz_clean($a[$i] ?? '', $x); return $o;
        case 'links': $o = []; if (is_array($v)) foreach ($s[1] as $k) if (array_key_exists($k, $v)) $o[$k] = sz_url($v[$k]); return $o ?: new stdClass;
        case 'dict': $o = []; if (is_array($v)) foreach ($v as $k => $x) if (preg_match($s[1], (string)$k) && count($o) < 1500) $o[$k] = sz_clean($x, $s[2]); return $o ?: new stdClass;
        case 'list': $o = []; if (is_array($v)) foreach (array_slice(array_values($v), 0, $s[2]) as $x) $o[] = sz_clean($x, $s[1]);
            if ($s[1][0] === 'map' && isset($s[1][1]['id'])) { $seen = []; $o = array_values(array_filter($o, function ($x) use (&$seen) { if ($x['id'] === '' || isset($seen[$x['id']])) return false; return $seen[$x['id']] = true; })); }
            return $o;
        case 'map': $o = []; foreach ($s[1] as $k => $x) { if (is_array($v) && array_key_exists($k, $v)) $o[$k] = sz_clean($v[$k], $x); else $o[$k] = sz_clean($x[0] === 'b' ? ['', ''] : null, $x); } return $o;
    }
    return null;
}
/* بيرجّع القيمة نضيفة، أو رسالة توضّح المشكلة */
function sz_check($sec, $v) {
    $all = sz_schema(); if (!isset($all[$sec])) return [null, 'قسم مش معروف.'];
    $c = json_decode(json_encode(sz_clean($v, $all[$sec])), true); $fx = sz_fixed();
    if (isset($fx[$sec]) && count($c) !== $fx[$sec]) return [null, 'العدد في القسم ده ثابت: ' . $fx[$sec] . '.'];
    if ($sec === 'team' && !array_filter($c['list'], function ($p) { return $p['on']; })) return [null, 'لازم شخص واحد على الأقل يفضل ظاهر في الفريق.'];
    if ($sec === 'projects' && !array_filter($c, function ($p) { return $p['on']; })) return [null, 'لازم مشروع واحد على الأقل يفضل ظاهر.'];
    if ($sec === 'team') foreach ($c['list'] as $p) if ($p['n'][0] === '' || $p['img'] === '' || $p['face'] === '') return [null, 'كل شخص محتاج اسم وصورة قبل الحفظ.'];
    if ($sec === 'projects') foreach ($c as $p) if ($p['n'][0] === '' || $p['win'] === '') return [null, 'كل مشروع محتاج اسم وصورة قبل الحفظ.'];
    if ($sec === 'settings') foreach (['eg', 'sa'] as $k) if (strlen($c['phones'][$k]['wa']) < 8) return [null, 'رقم الواتساب ناقص. اكتبه بكود الدولة، زي 201020727071.'];
    return [$c, null];
}
/* links الفاضية لازم توصل للمتصفح كـ {} مش [] */
function sz_json($c) {
    foreach (['texts', 'ui'] as $k) if (isset($c[$k]) && !$c[$k]) $c[$k] = new stdClass;
    if (isset($c['settings']['social']) && !$c['settings']['social']) $c['settings']['social'] = new stdClass;
    if (isset($c['team'])) foreach ($c['team']['list'] as &$p) if (!$p['links']) $p['links'] = new stdClass; unset($p);
    if (isset($c['projects'])) foreach ($c['projects'] as &$p) if (!$p['links']) $p['links'] = new stdClass; unset($p);
    return $c;
}

/* ---------- الصفحة ---------- */
function sz_page($c, $live, $base = '') {
    $t = file_get_contents(__DIR__ . '/page.html'); $s = $c['settings']; $r = [];
    $g2 = function ($x) { return preg_replace('/\|(.*)$/su', '<br><span class="g2">$1</span>', nl2br(sz_h($x), false)); };
    foreach ($c['texts'] as $k => $v) { $r['{{' . $k . '}}'] = $g2($v[0]); $r['{{' . $k . 'e}}'] = sz_h($v[1] !== '' ? $v[1] : $v[0]); }
    $m = null; foreach ($c['team']['list'] as $p) if ($p['on'] && (!$m || $p['id'] === $c['team']['main'])) $m = $p;
    $img = $s['share'] && $base ? '<meta property="og:image" content="' . sz_h($base . $s['share']) . '"><meta name="twitter:card" content="summary_large_image"><meta property="og:url" content="' . sz_h($base) . '"><link rel="canonical" href="' . sz_h($base) . '">' : '';
    $r['{{HEAD}}'] = '<title>' . sz_h($s['name'][0]) . "</title>\n" . '<meta property="og:title" content="' . sz_h($s['metaTitle'][0]) . '"><meta property="og:type" content="website"><meta property="og:site_name" content="' . sz_h($s['name'][0]) . '"><meta property="og:description" content="' . sz_h($s['metaDesc'][0]) . '">' . $img . "\n" . '<meta name="description" content="' . sz_h($s['metaDesc'][0]) . '">';
    $r['{{RN0}}'] = sz_h($s['rename']['text'][0]); $r['{{RN1}}'] = sz_h($s['rename']['text'][1]);
    $r['{{NUMS}}'] = implode('', array_map(function ($n) { return '<li><b>' . sz_h($n[0]) . '</b><span data-en="' . sz_h($n[2]) . '">' . sz_h($n[1]) . '</span></li>'; }, $s['nums']));
    $r['{{TELS}}'] = implode('', array_map(function ($p) { return '<div class="tel"><b data-en="' . sz_h($p['label'][1]) . '">' . sz_h($p['label'][0]) . '</b><a href="tel:+' . sz_h($p['wa']) . '">' . sz_h($p['show']) . '</a></div>'; }, [$s['phones']['eg'], $s['phones']['sa']]));
    $nm = ['ig' => ['إنستجرام', 'Instagram'], 'fb' => ['فيسبوك', 'Facebook'], 'be' => ['بيهانس', 'Behance'], 'li' => ['لينكدإن', 'LinkedIn'], 'tt' => ['تيك توك', 'TikTok'], 'yt' => ['يوتيوب', 'YouTube'], 'x' => ['إكس', 'X'], 'sn' => ['سناب شات', 'Snapchat'], 'wa' => ['واتساب', 'WhatsApp']]; $o = '';
    foreach ($s['social'] as $k => $u) if ($u && isset($nm[$k])) $o .= '<a href="' . sz_h($u) . '" target="_blank" rel="noopener" data-en="' . $nm[$k][1] . '">' . $nm[$k][0] . '</a>';
    $r['{{SOCIAL}}'] = $o; $r['{{MAINIMG}}'] = sz_h($m['img']);
    $c = sz_json($c); $c['live'] = $live;
    $r['{{SITE}}'] = 'window.SITE=' . json_encode($c, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP);
    $t = strtr($t, $r);
    return preg_replace_callback('/(href|src)="([a-z0-9]+\.(?:css|js))"/', function ($m) { return $m[1] . '="' . $m[2] . '?v=' . base_convert((string)@filemtime(SZ_ROOT . '/' . $m[2]), 10, 36) . '"'; }, $t);
}
function sz_base() {
    $h = $_SERVER['HTTP_HOST'] ?? ''; if (!preg_match('/^[a-z0-9.\-]+(:\d+)?$/i', $h)) return '';
    return (sz_https() ? 'https://' : 'http://') . $h . rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/')), '/') . '/';
}
