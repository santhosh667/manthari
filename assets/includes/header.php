<?php
$currentPage = basename($_SERVER['PHP_SELF'] ?? 'index.php');
?>
<!-- Font Awesome (shared across all pages) -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.0/css/all.min.css"
  integrity="sha512-DxV+EoADOkOygM4IR9yXP8Sb2qwgidEmeqAEmDKIOfPRQZOWbXCzLC6vjbZyy0vPisbH2SyW27+ddLVCN+OMzQ=="
  crossorigin="anonymous" referrerpolicy="no-referrer" />

<!-- Shared Scroll Progress Bar -->
<div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>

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
          <a class="nav-link <?php echo ($currentPage === 'product.php' || $currentPage === 'collection.php') ? 'active' : ''; ?>"
             <?php echo ($currentPage === 'product.php' || $currentPage === 'collection.php') ? 'aria-current="page"' : ''; ?>
             href="product.php">Shop</a>
        </li>
        <li class="nav-item">
          <a class="nav-link <?php echo ($currentPage === 'about.php') ? 'active' : ''; ?>"
             <?php echo ($currentPage === 'about.php') ? 'aria-current="page"' : ''; ?>
             href="about.php">About</a>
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
