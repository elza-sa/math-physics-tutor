<?php

require_once __DIR__ . '/Database.php';

class SubjectService
{
    private Database $database;

    public function __construct()
    {
        $this->database = new Database();
    }

    public function getSubjects(): array
    {
        $pdo = $this->database->getConnection();
        $statement = $pdo->query('SELECT * FROM subjects ORDER BY name ASC');

        return $statement->fetchAll();
    }

    public function getTopicsBySubject(int $subjectId): array
    {
        $pdo = $this->database->getConnection();
        $statement = $pdo->prepare('SELECT * FROM topics WHERE subject_id = :subject_id ORDER BY name ASC');
        $statement->execute([':subject_id' => $subjectId]);

        return $statement->fetchAll();
    }

    public function getExercisesByTopic(int $topicId): array
    {
        $pdo = $this->database->getConnection();
        $statement = $pdo->prepare('SELECT * FROM exercises WHERE topic_id = :topic_id ORDER BY id ASC');
        $statement->execute([':topic_id' => $topicId]);

        return $statement->fetchAll();
    }
}
