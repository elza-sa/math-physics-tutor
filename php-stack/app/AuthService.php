<?php

require_once __DIR__ . '/Database.php';

class AuthService
{
    private Database $database;

    public function __construct()
    {
        $this->database = new Database();
    }

    public function register(string $name, string $email, string $password, string $role = 'student'): array
    {
        $pdo = $this->database->getConnection();

        $existing = $pdo->prepare('SELECT id FROM users WHERE email = :email LIMIT 1');
        $existing->execute([':email' => strtolower(trim($email))]);

        if ($existing->fetch()) {
            return ['success' => false, 'message' => 'A user with this email already exists.'];
        }

        $passwordHash = password_hash($password, PASSWORD_BCRYPT);

        $statement = $pdo->prepare(
            'INSERT INTO users (name, email, password_hash, role, created_at) VALUES (:name, :email, :password_hash, :role, NOW())'
        );

        $statement->execute([
            ':name' => trim($name),
            ':email' => strtolower(trim($email)),
            ':password_hash' => $passwordHash,
            ':role' => $role,
        ]);

        return ['success' => true, 'message' => 'Registration successful.'];
    }

    public function login(string $email, string $password): array
    {
        $pdo = $this->database->getConnection();

        $statement = $pdo->prepare('SELECT * FROM users WHERE email = :email LIMIT 1');
        $statement->execute([':email' => strtolower(trim($email))]);
        $user = $statement->fetch();

        if (!$user || !password_verify($password, $user['password_hash'])) {
            return ['success' => false, 'message' => 'Invalid email or password.'];
        }

        return [
            'success' => true,
            'user' => [
                'id' => (int) $user['id'],
                'name' => $user['name'],
                'email' => $user['email'],
                'role' => $user['role'],
            ],
        ];
    }
}
