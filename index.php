<?php
define('SZ', 1); require __DIR__ . '/app/lib.php';
header('Content-Type: text/html; charset=utf-8'); header('Cache-Control: no-cache'); header('X-Content-Type-Options: nosniff'); header('X-Frame-Options: SAMEORIGIN'); header('Referrer-Policy: strict-origin-when-cross-origin');
$over = null; $live = true;
if (isset($_GET['preview'])) {                      // معاينة من اللوحة، بتفتح للي داخل بس
    $u = sz_user(); if ($u) { $over = sz_get('draft-' . $u['id'], null); $live = false; header('Cache-Control: no-store'); header('X-Robots-Tag: noindex'); }
}
echo sz_page(sz_content($over), $live, sz_base());
