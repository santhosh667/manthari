<?php
$currentPage = basename($_SERVER['PHP_SELF'] ?? 'index.php');
?>
<!-- Shared Google Fonts (ensures identical loader & typography on ALL pages) -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">

<!-- Font Awesome (shared across all pages) -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.0/css/all.min.css"
  integrity="sha512-DxV+EoADOkOygM4IR9yXP8Sb2qwgidEmeqAEmDKIOfPRQZOWbXCzLC6vjbZyy0vPisbH2SyW27+ddLVCN+OMzQ=="
  crossorigin="anonymous" referrerpolicy="no-referrer" />

<!-- Shared Scroll Progress Bar -->
<div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>

<?php
$loaderPageLabels = [
  'index.php' => 'Home',
  'about.php' => 'About Manthari',
  'shop.php' => 'Our Collections',
  'collection.php' => 'Product Showcase',
  'contact.php' => 'Contact Desk',
  'shipping-policy.php' => 'Shipping Policy',
  'terms-and-conditions.php' => 'Terms & Conditions',
];
$loaderPageLabel = $loaderPageLabels[$currentPage] ?? 'Manthari Exports';
?>
<!-- Common Innovative Loom Page Loader (All Pages) -->
<link rel="stylesheet" href="assets/includes/loader.css?v=3">
<div class="m-loader" id="manthariLoader" role="status" aria-live="polite" aria-label="Loading <?php echo htmlspecialchars($loaderPageLabel, ENT_QUOTES, 'UTF-8'); ?>">
  <div class="m-loader-shutters" aria-hidden="true">
    <span class="m-shutter"></span>
    <span class="m-shutter"></span>
    <span class="m-shutter"></span>
    <span class="m-shutter"></span>
  </div>
  <canvas class="m-loader-canvas" id="mLoaderCanvas" aria-hidden="true"></canvas>
  <div class="m-loader-aura" aria-hidden="true"></div>

  <div class="m-loader-center">
    <div class="m-wordmark-stack" aria-hidden="true">
      <span class="m-wordmark-outline">MANTHARI</span>
      <span class="m-wordmark-fill">MANTHARI</span>
      <span class="m-wordmark-beam"></span>
    </div>
    <span class="m-loader-tagline">Rooted in Heritage, Woven for the World</span>
  </div>

  <div class="m-loader-bottom">
    <div class="m-loader-counter" aria-hidden="true">
      <span class="m-loader-num" id="mLoaderPercent">00</span>
      <span class="m-loader-unit">%</span>
    </div>
  </div>
</div>
<script>document.documentElement.classList.add("m-loading");</script>

<nav class="navbar navbar-expand-lg m-navbar">
  <div class="container-fluid">
    <a class="navbar-brand" href="index.php">
      <img src="assets/images/logo/header_logo.png" alt="Manthari Exports">
    </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
      aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <i class="fa-solid fa-bars"></i>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
        <li class="nav-item">
          <a class="nav-link <?php echo ($currentPage === 'index.php') ? 'active' : ''; ?>"
             <?php echo ($currentPage === 'index.php') ? 'aria-current="page"' : ''; ?>
             href="index.php">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link <?php echo ($currentPage === 'about.php') ? 'active' : ''; ?>"
             <?php echo ($currentPage === 'about.php') ? 'aria-current="page"' : ''; ?>
             href="about.php">About</a>
        </li>
        <li class="nav-item">
          <a class="nav-link <?php echo ($currentPage === 'collection.php' || $currentPage === 'shop.php') ? 'active' : ''; ?>"
             <?php echo ($currentPage === 'collection.php' || $currentPage === 'shop.php') ? 'aria-current="page"' : ''; ?>
             href="collection.php">Collections</a>
        </li>
        <li class="nav-item">
          <a class="nav-link <?php echo ($currentPage === 'contact.php') ? 'active' : ''; ?>"
             <?php echo ($currentPage === 'contact.php') ? 'aria-current="page"' : ''; ?>
             href="contact.php">Contact</a>
        </li>
        <li class="nav-item d-flex align-items-center m-nav-socials">
          <a target="_blank" rel="noopener noreferrer" class="nav-link" href="https://www.linkedin.com/company/manthari/" aria-label="Manthari on LinkedIn">
            <i class="fa-brands fa-linkedin-in"></i>
          </a>
          <a target="_blank" rel="noopener noreferrer" class="nav-link" href="https://www.instagram.com/manthari_exports?igsh=MXhzcm01NHRmbmdiag==" aria-label="Manthari on Instagram">
            <i class="fa-brands fa-instagram"></i>
          </a>
        </li>
      </ul>
    </div>
  </div>
</nav>
