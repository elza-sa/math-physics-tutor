<?php

require_once __DIR__ . '/Database.php';

class ProgressService
{
    private Database $database;

    public function __construct()
    {
        $this->database = new Database();
    }

    public function getProgress(int $userId): array
    {
        $pdo = $this->database->getConnection();
        $statement = $pdo->prepare('SELECT * FROM progress WHERE user_id = :user_id ORDER BY updated_at DESC');
        $statement->execute([':user_id' => $userId]);

        return $statement->fetchAll();
    }

    public function updateProgress(int $userId, int $topicId, float $score): void
    {
        $pdo = $this->database->getConnection();

        $statement = $pdo->prepare(
            'INSERT INTO progress (user_id, topic_id, score, updated_at) VALUES (:user_id, :topic_id, :score, NOW())
             ON DUPLICATE KEY UPDATE score = VALUES(score), updated_at = NOW()'
        );

        $statement->execute([
            ':user_id' => $userId,
            ':topic_id' => $topicId,
            ':score' => $score,
        ]);
    }
}
