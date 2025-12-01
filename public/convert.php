<?php
require __DIR__ . "/../vendor/autoload.php";

$input = file_get_contents("php://input");

$data = json_decode($input, true);

$markdown = $data["markdown"];

$parsedown = new Parsedown();

$html = $parsedown->text(($markdown));
header("Content-Type: text/html; charset=UTF-8");
echo $html;