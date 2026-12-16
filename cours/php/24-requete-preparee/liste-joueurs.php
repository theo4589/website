<?php
try {
    $pdo = new PDO('mysql:host=localhost;dbname=esport;charset=utf8mb4', 'root', '');
} catch (PDOException $exception) {
    die('Connexion à la base impossible : ' . $exception->getMessage());
}