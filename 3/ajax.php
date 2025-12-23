<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $type = isset($_POST['type']) ? $_POST['type'] : '';
    
    if ($type === 'nickname') {
        $data = [
            'Some Result List 1',
            'Some Result List 2',
            'Some Result List 3',
            'Some Result List 4',
            'Some Result List 5',
            'Some Result List 6',
            'Some Result List 7',
            'Some Result List 8',
            'Some Result List 9',
            'Some Result List 10',
            'Some Result List 11',
            'Some Result List 12',
            'Some Result List 13',
            'Some Result List 14',
            'Some Result List 15'
        ];
        echo json_encode(['success' => true, 'data' => $data]);
    } elseif ($type === 'news') {
        $data = [];
        for ($i = 1; $i <= 20; $i++) {
            $data[] = [
                'id' => $i,
                'title' => 'News title ' . $i,
                'preview' => 'News example news example News example news example News example news example News example news example News example news example News example news example News example news example News example news example',
                'content' => 'Full news content ' . $i . '. News example news example News example news example News example news example News example news example News example news example News example news example News example news example News example news example News example news example. Additional information about this news item with more details and context.'
            ];
        }
        echo json_encode(['success' => true, 'data' => $data]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Invalid type parameter']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Only POST requests are allowed']);
}
?>
