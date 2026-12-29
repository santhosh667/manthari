<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- Title & Description -->
  <title>Shipping Policy - Manthari</title>
  <meta name="description" content="Read Manthari’s shipping policy for bulk towel orders, FOB, EXW, CIF terms, global delivery, and export documentation.">

  <!-- Favicon -->
  <link rel="shortcut icon" href="https://manthari.in/assets/images/about/favicon.png" type="image/x-icon">

  <!-- Open Graph -->
  <meta property="og:title" content="Shipping Policy - Manthari">
  <meta property="og:description" content="Read Manthari’s shipping policy for bulk towel orders, FOB, EXW, CIF terms, global delivery, and export documentation.">
  <meta property="og:image" content="https://manthari.in/assets/images/about/favicon.png">
  <meta property="og:url" content="https://manthari.com/shipping">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Manthari">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Shipping Policy - Manthari">
  <meta name="twitter:description" content="Read Manthari’s shipping policy for bulk towel orders, FOB, EXW, CIF terms, global delivery, and export documentation.">
  <meta name="twitter:image" content="https://manthari.in/assets/images/about/favicon.png">

  <!-- Canonical URL -->
  <link rel="canonical" href="https://manthari.com/shipping">

  <!-- Bootstrap -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">

  <!-- Custom Styles -->
  <link rel="stylesheet" href="assets/includes/header.css">
  <link rel="stylesheet" href="assets/includes/footer.css">
  <link rel="stylesheet" href="assets/CSS/style.css">
  <link rel="stylesheet" href="assets/CSS/shipping.css">

  <style>

    body {
      font-family: var(--montserrat);
      background: #f8f9fa;
      color: #333;
    }

    .shipping-header {
      background: linear-gradient(135deg, #00416a, #e4e5e6);
      color: white;
      padding: 150px 20px;
      text-align: center;
      font-family: var(--inter);
    }

    .shipping-header h1 {
      font-size: 2.8rem;
      font-weight: 700;
      font-family: var(--waterfall);
    }

    .shipping-header p {
      font-size: 1.1rem;
      font-family: var(--inter);
    }

    .shipping-content {
      max-width: 900px;
      margin: 50px auto;
      background: white;
      padding: 40px;
      border-radius: 10px;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
      font-family: var(--montserrat);
    }

    .shipping-content h2 {
      color: #00416a;
      font-weight: 600;
      margin-bottom: 20px;
      font-family: var(--inter);
    }

    .shipping-list li {
      margin-bottom: 15px;
      line-height: 1.7;
      padding-left: 25px;
      position: relative;
    }

    .shipping-list li::before {
      content: "•";
      position: absolute;
      left: 0;
      top:-23px;
      font-size:40px;
      color: #00416a;
      font-weight: bold;
    }
  </style>
</head>

<body>
  <!-- header Start-->
  <?php include 'assets/includes/header.php'; ?>
  <!-- header End -->

  <!-- Hero Section -->
  <section class="shipping-header" data-aos="fade-down">
    <h1>Shipping Policy</h1>
    <p>Our Terms for Bulk Towel Shipping Worldwide</p>
  </section>

  <!-- Shipping Content -->
  <section class="shipping-content" data-aos="fade-up">
    <h2>Our Shipping Policy</h2>
    <ul class="shipping-list" style="list-style-type:none;">
      <li>Manthari ships bulk towel orders globally using sea (FCL/LCL), air, or international courier as appropriate.</li>
      <li>Standard shipping terms are FOB (Free On Board) or EXW (Ex-Works); CIF or others can be arranged if agreed.</li>
      <li>Shipping timelines and available freight options are specified in each contract and depend on production and destination.</li>
      <li>Buyers receive full export documentation (invoice, packing list, bill of lading, certificate of origin if needed).</li>
      <li>Freight, insurance, import clearance, and local delivery at the destination are the buyer’s responsibility unless agreed otherwise.</li>
    </ul>
  </section>

  <!-- Footer -->
  <?php include 'assets/includes/footer.php'; ?>

  <!-- Scripts -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
  <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
  <script>
    AOS.init({
      disable: function () {
        return window.innerWidth < 600;
      }
    });
  </script>
</body>

</html>
