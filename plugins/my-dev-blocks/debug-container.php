<?php
/**
 * Debug script for Container Block
 * Add this to your functions.php temporarily or access directly
 */

// Only run if user is admin
if (!current_user_can('administrator')) {
    die('Access denied');
}

echo "<h2>Container Block Debug Information</h2>";

// Get the latest post with content
$posts = get_posts([
    'numberposts' => 5,
    'post_status' => 'publish'
]);

echo "<h3>Recent Posts:</h3>";
foreach ($posts as $post) {
    echo "<h4>Post ID: {$post->ID} - {$post->post_title}</h4>";
    echo "<p><strong>Content Length:</strong> " . strlen($post->post_content) . " characters</p>";
    
    // Check if content contains our container block
    if (strpos($post->post_content, 'create-block/container-block') !== false) {
        echo "<p style='color: green;'><strong>✓ Contains Container Block!</strong></p>";
        
        // Parse blocks
        $blocks = parse_blocks($post->post_content);
        echo "<h5>Parsed Blocks:</h5>";
        echo "<pre>" . print_r($blocks, true) . "</pre>";
        
        // Look for container blocks specifically
        foreach ($blocks as $block) {
            if ($block['blockName'] === 'create-block/container-block') {
                echo "<h5>Container Block Found:</h5>";
                echo "<p><strong>Block Name:</strong> " . $block['blockName'] . "</p>";
                echo "<p><strong>Inner Content:</strong></p>";
                echo "<pre>" . htmlspecialchars($block['innerContent'][0] ?? 'No inner content') . "</pre>";
                echo "<p><strong>Inner HTML:</strong></p>";
                echo "<pre>" . htmlspecialchars($block['innerHTML'] ?? 'No inner HTML') . "</pre>";
                echo "<p><strong>Inner Blocks:</strong></p>";
                echo "<pre>" . print_r($block['innerBlocks'] ?? [], true) . "</pre>";
            }
        }
    } else {
        echo "<p style='color: red;'>✗ No Container Block found</p>";
    }
    echo "<hr>";
}

// Check if our block is registered
echo "<h3>Block Registration Check:</h3>";
$registered_blocks = WP_Block_Type_Registry::get_instance()->get_all_registered();
if (isset($registered_blocks['create-block/container-block'])) {
    echo "<p style='color: green;'>✓ Container Block is registered</p>";
    $block_type = $registered_blocks['create-block/container-block'];
    echo "<p><strong>Block Type:</strong> " . $block_type->name . "</p>";
    echo "<p><strong>Has Save Function:</strong> " . (isset($block_type->save) ? 'Yes' : 'No') . "</p>";
    echo "<p><strong>Has Render Callback:</strong> " . (isset($block_type->render_callback) ? 'Yes' : 'No') . "</p>";
} else {
    echo "<p style='color: red;'>✗ Container Block is NOT registered</p>";
}

// Check build files
echo "<h3>Build Files Check:</h3>";
$build_path = __DIR__ . '/build/container-block/';
if (file_exists($build_path)) {
    echo "<p style='color: green;'>✓ Build directory exists</p>";
    $files = scandir($build_path);
    foreach ($files as $file) {
        if ($file !== '.' && $file !== '..') {
            echo "<p>- {$file}</p>";
        }
    }
} else {
    echo "<p style='color: red;'>✗ Build directory does not exist</p>";
}
?>
