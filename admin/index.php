<?php
define('SZ', 1); require dirname(__DIR__) . '/app/lib.php';
header('Content-Type: text/html; charset=utf-8'); header('Cache-Control: no-store'); header('X-Content-Type-Options: nosniff'); header('X-Frame-Options: DENY'); header('Referrer-Policy: no-referrer'); header('X-Robots-Tag: noindex, nofollow');
header("Content-Security-Policy: default-src 'self'; img-src 'self' data: blob:; media-src 'self' blob:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; frame-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'");
$v = function ($f) { return $f . '?v=' . base_convert((string)@filemtime(__DIR__ . '/' . $f), 10, 36); };
?><!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>لوحة سند زاد</title><meta name="robots" content="noindex">
<link rel="icon" href="../img/fav.svg"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700;800&family=Exo+2:wght@600;700&family=Tajawal:wght@400;500;700&display=swap">
<link rel="stylesheet" href="<?= $v('admin.css') ?>"></head>
<body><div id="app"><p class="boot">بنفتح اللوحة…</p></div><div id="toast" role="status" aria-live="polite"></div>
<noscript>اللوحة محتاجة JavaScript.</noscript>
<script src="<?= $v('../icons.js') ?>"></script><script src="<?= $v('../social.js') ?>"></script><script src="<?= $v('media.js') ?>"></script><script src="<?= $v('admin.js') ?>"></script></body></html>
