<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Color Tools Dashboard</title>
<link rel="stylesheet" href="css/style.css">
</head>

<body>

<div class="container">

<aside class="sidebar">
    <h2>🎨 Color Tools</h2>
    <ul>
        <li class="nav active" data-section="dashboard">Dashboard</li>
        <li class="nav" data-section="color-picker">Color Picker</li>
        <li class="nav" data-section="image-picker">Image Picker</li>
    </ul>
</aside>

<main class="main">

<div class="header">
    <h1 id="section-title">Dashboard</h1>
</div>

<!-- DASHBOARD -->
<section id="dashboard" class="section active">
    <div class="cards">
        <div class="card">
            <h3>Welcome 👋</h3>
            <p>Modern HTML Color Tools Project Dashboard.</p>
        </div>
    </div>
</section>

<!-- COLOR PICKER -->
<section id="color-picker" class="section">

<div class="color-tool">

<div class="color-left card">

<h3>Color Picker Tool</h3>

<input type="color" id="picker">

<div id="color-preview"></div>

<p><strong>HEX:</strong> <span id="hex-value">#000000</span></p>
<p><strong>RGB:</strong> <span id="rgb-value">rgb(0,0,0)</span></p>

<button class="btn" id="copy-btn">Copy HEX</button>

<h4 style="margin-top:15px;">Recent Colors</h4>
<div id="colorHistory" class="harmony-colors"></div>

</div>


<div class="color-right card">

<select id="harmony">
    <option value="">Choose harmony...</option>
    <option value="Analogous">Analogous</option>
    <option value="Complementary">Complementary</option>
    <option value="Triadic">Triadic</option>
</select>

<div class="big-preview" id="big-preview">#000000</div>

<div class="harmony-colors" id="harmony-colors"></div>

</div>

</div>
</section>

<!-- IMAGE PICKER -->
<section id="image-picker" class="section">

<div class="card">

<h3>Image Color Picker</h3>

<input type="file" id="imageUpload" accept="image/*">
<canvas id="imageCanvas"></canvas>

<div id="imageColors" class="harmony-colors"></div>

</div>
</section>

</main>
</div>

<script src="js/main.js"></script>
<script src="js/color-picker.js"></script>
<script src="js/image-picker.js"></script>

</body>
</html>