<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- Title & Description -->
  <title>Terms & Conditions - Manthari</title>
  <meta name="description" content="Read Manthari’s Terms & Conditions for premium towel manufacturing, bulk export, and private label services.">

  <!-- Favicon -->
  <link rel="shortcut icon" href="https://manthari.in/assets/images/about/favicon.png" type="image/x-icon">

  <!-- Open Graph -->
  <meta property="og:title" content="Terms & Conditions - Manthari">
  <meta property="og:description" content="Read Manthari’s Terms & Conditions for premium towel manufacturing, bulk export, and private label services.">
  <meta property="og:image" content="https://manthari.in/assets/images/about/favicon.png">
  <meta property="og:url" content="https://manthari.com/terms">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Manthari">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Terms & Conditions - Manthari">
  <meta name="twitter:description" content="Read Manthari’s Terms & Conditions for premium towel manufacturing, bulk export, and private label services.">
  <meta name="twitter:image" content="https://manthari.in/assets/images/about/favicon.png">

  <!-- Canonical URL -->
  <link rel="canonical" href="https://manthari.com/terms">

  <!-- Bootstrap -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">

  <!-- Custom Styles -->
  <link rel="stylesheet" href="assets/includes/header.css">
  <link rel="stylesheet" href="assets/includes/footer.css">
  <link rel="stylesheet" href="assets/CSS/style.css">
  <link rel="stylesheet" href="assets/CSS/terms.css">

  <style>
    body {
  font-family: var(--montserrat);
  background: #f8f9fa;
  color: #333;
}

.terms-header {
  background: linear-gradient(135deg, #00416a, #e4e5e6);
  color: white;
  padding: 150px 20px;
  text-align: center;
  font-family: var(--inter);
}

.terms-header h1 {
  font-size: 2.8rem;
  font-weight: 700;
  font-family: var(--waterfall);
}

.terms-header p {
  font-size: 1.1rem;
  font-family: var(--inter);
}

.terms-content {
  max-width: 900px;
  margin: 50px auto;
  background: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  font-family: var(--montserrat);
}

.terms-content h2 {
  color: #00416a;
  font-weight: 600;
  margin-bottom: 20px;
  font-family: var(--inter);
}

.terms-list li {
  margin-bottom: 15px;
  line-height: 1.7;
  padding-left: 25px;
  position: relative;
  font-family: var(--montserrat);
}

.terms-list li::before {
  content: "•";
  position: absolute;
  left: 0;
  top:-23px;
  color: #00416a;
  font-weight: bold;
  font-size:40px;
}

  </style>
</head>

<body>
  <!-- header Start-->
  <?php include 'assets/includes/header.php'; ?>
  <!-- header End -->

  <!-- Hero Section -->
  <section class="terms-header" data-aos="fade-down">
    <h1>Terms & Conditions</h1>
    <p>Our Policies for Premium Towel Exports</p>
  </section>

  <!-- Terms Content -->
  <section class="terms-content" data-aos="fade-up">
    <h2>General Terms</h2>
    <ul class="terms-list" style="list-style-type:none;">
      <li>All towel sales are governed by Manthari’s policy, only binding upon written confirmation or invoice acceptance.</li>
      <li>Product descriptions are guides; custom orders for towels cannot be cancelled once approved without mutual consent and compensation for incurred costs.</li>
      <li>Quoted prices for bulk towels and bamboo towels are valid for 30 days and may adjust due to input cost changes or exchange rates.</li>
      <li>Payment is due in two installments: 50% advance before towel production, 50% balance before shipment. Banking fees are borne by the buyer.</li>
      <li>Deliveries are typically FOB, EXW, or CIF, with risk transferred under Incoterms. Late delivery does not entitle to penalties unless previously agreed.</li>
      <li>Buyers are responsible for all import clearance, duties, and compliance.</li>
      <li>Inspection and claims for shortages or defects must be made within five days of towel delivery. Approved issues are credited or replaced.</li>
      <li>Towels are warranted to match agreed specifications at shipment; liability is limited to the shipment’s value.</li>
      <li>Manthari is not liable for delays caused by force majeure (war, supply chain disruption, acts of God).</li>
      <li>Disputes are resolved under Manthari’s chosen jurisdiction, unless otherwise agreed.</li>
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
