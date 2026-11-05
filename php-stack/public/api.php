<?php
header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/../app/Database.php';
require_once __DIR__ . '/../app/AuthService.php';
require_once __DIR__ . '/../app/SubjectService.php';
require_once __DIR__ . '/../app/ProgressService.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = strtolower((string) ($_REQUEST['action'] ?? 'subjects'));

if ($method === 'GET' && ($action === null || $action === 'subjects')) {
    $service = new SubjectService();
    echo json_encode(['success' => true, 'data' => $service->getSubjects()]);
    exit;
}

if ($method === 'GET' && $action === 'topics') {
    $subjectId = (int) ($_GET['subject_id'] ?? 0);
    if ($subjectId <= 0) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'subject_id is required.']);
        exit;
    }

    $service = new SubjectService();
    echo json_encode(['success' => true, 'data' => $service->getTopicsBySubject($subjectId)]);
    exit;
}

if ($method === 'GET' && $action === 'progress') {
    $userId = (int) ($_GET['user_id'] ?? 0);
    if ($userId <= 0) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'user_id is required.']);
        exit;
    }

    $progress = new ProgressService();
    echo json_encode(['success' => true, 'data' => $progress->getProgress($userId)]);
    exit;
}

if ($method === 'POST' && $action === 'register') {
    $input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

    $name = trim((string) ($input['name'] ?? ''));
    $email = trim((string) ($input['email'] ?? ''));
    $password = (string) ($input['password'] ?? '');

    if ($name === '' || $email === '' || $password === '') {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'name, email, and password are required.']);
        exit;
    }

    $auth = new AuthService();
    $result = $auth->register($name, $email, $password, 'student');
    echo json_encode($result);
    exit;
}

if ($method === 'POST' && $action === 'login') {
    $input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

    $email = trim((string) ($input['email'] ?? ''));
    $password = (string) ($input['password'] ?? '');

    if ($email === '' || $password === '') {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'email and password are required.']);
        exit;
    }

    $auth = new AuthService();
    $result = $auth->login($email, $password);
    echo json_encode($result);
    exit;
}

http_response_code(404);
echo json_encode(['success' => false, 'message' => 'Endpoint not found.']);
