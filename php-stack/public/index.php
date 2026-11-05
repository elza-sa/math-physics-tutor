<?php
require_once __DIR__ . '/../app/Database.php';
require_once __DIR__ . '/../app/SubjectService.php';

$service = new SubjectService();
$subjects = $service->getSubjects();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Math-Physics Tutor</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f4f7fb;
            margin: 0;
            padding: 32px;
            color: #1f2937;
        }
        .container {
            max-width: 1100px;
            margin: 0 auto;
        }
        h1 {
            margin-bottom: 12px;
        }
        .cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 20px;
            margin-top: 24px;
        }
        .card {
            background: white;
            border-radius: 12px;
            padding: 20px;
            box-shadow: 0 8px 18px rgba(15, 23, 42, 0.08);
        }
        .tag {
            display: inline-block;
            background: #dbeafe;
            color: #1d4ed8;
            padding: 6px 10px;
            border-radius: 999px;
            font-size: 12px;
            margin-bottom: 14px;
        }
        button {
            background: #2563eb;
            color: white;
            border: 0;
            border-radius: 8px;
            padding: 10px 16px;
            cursor: pointer;
            margin-top: 10px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Math-Physics Tutor</h1>
        <p>Interactive educational platform for mathematics and physics learning.</p>

        <div class="cards">
            <?php foreach ($subjects as $subject): ?>
                <div class="card">
                    <div class="tag"><?php echo htmlspecialchars($subject['name']); ?></div>
                    <h2><?php echo htmlspecialchars($subject['name']); ?></h2>
                    <p><?php echo htmlspecialchars($subject['description'] ?? 'Learning content for this subject.'); ?></p>
                    <button type="button" onclick="alert('Open topic list for <?php echo htmlspecialchars($subject['name']); ?> in the API.')">
                        Explore
                    </button>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</body>
</html>
