<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Enquiry - Manthari</title>
    <link rel="shortcut icon" href="https://manthari.in/assets/images/about/favicon.png" type="image/x-icon">

    <!-- Social Media Share Image (Open Graph) -->
    <meta property="og:title" content="Manthari - Premium Towels Export">
    <meta property="og:description"
        content="We export premium towels directly from our looms to your shelves with seamless logistics and excellent service.">
    <meta property="og:image" content="https://manthari.in/assets/images/about/favicon.png">
    <meta property="og:url" content="https://manthari.com/">
    <meta property="og:type" content="website">

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Manthari - Premium Towels Export">
    <meta name="twitter:description"
        content="We export premium towels directly from our looms to your shelves with seamless logistics and excellent service.">
    <meta name="twitter:image" content="https://manthari.in/assets/images/about/favicon.png">

    <!-- Bootstrap link -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="assets/includes/header.css">
    <link rel="stylesheet" href="assets/includes/footer.css">
    <link rel="stylesheet" href="assets/CSS/style.css">
    <link rel="stylesheet" href="assets/CSS/enquiry.css">
    <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
</head>

<body>
    <!-- header Start-->
    <?php include 'assets/includes/header.php'; ?>
    <!-- header End -->

    <!-- Hero section Start -->
    <section class="enquiry">

        <div class="enq-wrap">
            <!-- top-right pills -->
            <div class="enq-actions">
                <a class="pill pill--solid" href="enquiry.php">SEND ENQUIRY</a>
                <a class="pill" href="contact.php">CONTACT</a>
            </div>

            <section class="product-showcase container">
  <div class="row gy-5 align-items-start">
    
    <!-- Left: Product Image with Slider -->
    <div class="col-md-6 h-100">
      <div class="swiper main-slider align-items-stretch">
        <div class="swiper-wrapper h-100">
          <div class="swiper-slide h-100"><img src="assets/images/product2/pro1.png" class="" alt="Product 1"></div>
          <div class="swiper-slide h-100"><img src="assets/images/product2/pro2.png" class="" alt="Product 2"></div>
          <div class="swiper-slide h-100"><img src="assets/images/product2/pro3.png" class="" alt="Product 3"></div>
        </div>
        <!-- Pagination -->
        <div class="swiper-pagination"></div>
      </div>
      
      <!-- Thumbnails -->
      <div class="swiper thumb-slider mt-3">
        <div class="swiper-wrapper">
          <div class="swiper-slide"><img src="assets/images/product2/pro1.png" class="img-fluid" alt="Thumb 1"></div>
          <div class="swiper-slide"><img src="assets/images/product2/pro2.png" class="img-fluid" alt="Thumb 2"></div>
          <div class="swiper-slide"><img src="assets/images/product2/pro3.png" class="img-fluid" alt="Thumb 3"></div>
        </div>
      </div>
    </div>
    
    <!-- Right: Product Info -->
    <div class="col-md-6">
      <h3 class="product-title">Soft Comfort Hand towel | 100% Cotton | Customizable</h3>
      
      <!-- Features -->
      <div class="product-features d-flex justify-content-center gap-5 my-5 py-5 border-bottom border-black">
        <div class="feature text-center">
          <img src="assets/images/product2/col-icon1.png" alt="Quick Dry" width="40"><br>
          <small>Quick Dry</small>
        </div>
        <div class="feature text-center mt-5">
          <img src="assets/images/product2/col-icon2.png" alt="Water Absorbent" width="40"><br>
          <small>Water Absorbent</small>
        </div>
        <div class="feature text-center">
          <img src="assets/images/product2/col-icon3.png" alt="Sanitized" width="40"><br>
          <small>Sanitized</small>
        </div>
      </div>
      
      <!-- Description -->
      <p class="contact__sub">DESCRIPTION</p>
      <p class="desc-p">
        Manthari’s terry hand towels offer fast absorbency, quick drying, and sanitized hygiene—ideal for hotels, institutions, and retailers seeking reliable quality at scale.
      </p>
      <p class="desc-p">
        Take advantage of full customization: select colors, sizes, branded designs, and packing options to perfectly match your business needs—streamlining your supply chain and reinforcing your brand with every order.
      </p>
      
      <!-- Button -->
      <a href="enquiry.php" class="btn-dashed">SEND ENQUIRY</a>
    </div>
  </div>
</section>
            <!-- Hello block -->
            <h2 class="script">Hello!</h2>
            <p class="lead">Hi! How can i Help You?</p>
            <form class="contact__form" action="enquiry-form.php" method="post" autocomplete="on">
                <label class="query">
                    <textarea name="query" placeholder="Enter your Query........." rows="3"></textarea>
                </label>
                <div class="contact__btns">
                    <button type="submit" class="btn-dashed" id="submitBtn">
                        <span class="btn-text">Submit</span>
                        <span class="spinner-border spinner-border-sm d-none" role="status" aria-hidden="true"></span>
                    </button>

                    <button type="reset" class="btn-dashed btn-ghost">Reset</button>
                </div>
            </form>

            <!-- Call us block -->
            <h2 class="script mt-60">Call us…</h2>

            <div class="hours">
                <div class="line"><strong>Opening Hours</strong></div>
                <div class="line">Monday to Saturday : 9:00 AM to 8:00 PM</div>
            </div>

            <ul class="contacts">
                <li>
                    <span class="ico">
                        <!-- phone outline -->
                        <i class="fa-solid fa-phone-volume"></i>
                    </span>
                    <a style="color:#000" href="tel:+91 99521 1826"><span class="txt">+91 99521 1826</span></a>
                </li>

                <li>
                    <span class="ico">
                        <!-- envelope outline -->
                        <i class="fa-solid fa-envelope"></i>
                    </span>
                    <a style="color:#000" href="mailto:admin@manthari.in"><span class="txt">admin@manthari.in</span></a>
                </li>
            </ul>
            <section class="terms-section">
    <div class="container">
        <h2 class="script mt-60">Terms & Conditions</h2>
        <p class="contact__sub">Let us clear your doubts..!</p>

        <div class="accordion terms-accordion" id="termsAccordion">

            <!-- Item 1 -->
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button" type="button" data-bs-toggle="collapse"
                        data-bs-target="#term1" aria-expanded="true" aria-controls="term1">
                        1. Scope & Application
                    </button>
                </h2>
                <div id="term1" class="accordion-collapse collapse show" data-bs-parent="#termsAccordion">
                    <div class="accordion-body">
                        All towel sales are governed by Manthari’s policy, only binding upon written confirmation or invoice acceptance.
                    </div>
                </div>
            </div>

            <!-- Item 2 -->
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                        data-bs-target="#term2" aria-expanded="false" aria-controls="term2">
                        2. Product Descriptions & Orders
                    </button>
                </h2>
                <div id="term2" class="accordion-collapse collapse" data-bs-parent="#termsAccordion">
                    <div class="accordion-body">
                        Product descriptions are guides; custom orders for towels cannot be cancelled once approved without mutual consent and compensation for incurred costs.
                    </div>
                </div>
            </div>

            <!-- Item 3 -->
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                        data-bs-target="#term3" aria-expanded="false" aria-controls="term3">
                        3. Pricing & Quotations
                    </button>
                </h2>
                <div id="term3" class="accordion-collapse collapse" data-bs-parent="#termsAccordion">
                    <div class="accordion-body">
                        Quoted prices for bulk towels and bamboo towels are valid for 30 days and may adjust due to input cost changes or exchange rates.
                    </div>
                </div>
            </div>

            <!-- Item 4 -->
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                        data-bs-target="#term4" aria-expanded="false" aria-controls="term4">
                        4. Payment Terms
                    </button>
                </h2>
                <div id="term4" class="accordion-collapse collapse" data-bs-parent="#termsAccordion">
                    <div class="accordion-body">
                        Payment is due in two installments: 50% advance before towel production, 50% balance before shipment. Banking fees are borne by the buyer.
                    </div>
                </div>
            </div>

            <!-- Item 5 -->
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                        data-bs-target="#term5" aria-expanded="false" aria-controls="term5">
                        5. Delivery & Risk
                    </button>
                </h2>
                <div id="term5" class="accordion-collapse collapse" data-bs-parent="#termsAccordion">
                    <div class="accordion-body">
                        Deliveries are typically FOB, EXW, or CIF, with risk transferred under Incoterms. Late delivery does not entitle to penalties unless previously agreed.
                    </div>
                </div>
            </div>

            <!-- Item 6 -->
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                        data-bs-target="#term6" aria-expanded="false" aria-controls="term6">
                        6. Import & Compliance
                    </button>
                </h2>
                <div id="term6" class="accordion-collapse collapse" data-bs-parent="#termsAccordion">
                    <div class="accordion-body">
                        Buyers are responsible for all import clearance, duties, and compliance.
                    </div>
                </div>
            </div>

            <!-- Item 7 -->
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                        data-bs-target="#term7" aria-expanded="false" aria-controls="term7">
                        7. Inspection & Claims
                    </button>
                </h2>
                <div id="term7" class="accordion-collapse collapse" data-bs-parent="#termsAccordion">
                    <div class="accordion-body">
                        Inspection and claims for shortages or defects must be made within five days of towel delivery. Approved issues are credited or replaced.
                    </div>
                </div>
            </div>

            <!-- Item 8 -->
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                        data-bs-target="#term8" aria-expanded="false" aria-controls="term8">
                        8. Warranty & Liability
                    </button>
                </h2>
                <div id="term8" class="accordion-collapse collapse" data-bs-parent="#termsAccordion">
                    <div class="accordion-body">
                        Towels are warranted to match agreed specifications at shipment; liability is limited to the shipment’s value.
                    </div>
                </div>
            </div>

            <!-- Item 9 -->
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                        data-bs-target="#term9" aria-expanded="false" aria-controls="term9">
                        9. Force Majeure
                    </button>
                </h2>
                <div id="term9" class="accordion-collapse collapse" data-bs-parent="#termsAccordion">
                    <div class="accordion-body">
                        Manthari is not liable for delays caused by force majeure (war, supply chain disruption, acts of God).
                    </div>
                </div>
            </div>

            <!-- Item 10 -->
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                        data-bs-target="#term10" aria-expanded="false" aria-controls="term10">
                        10. Governing Law & Disputes
                    </button>
                </h2>
                <div id="term10" class="accordion-collapse collapse" data-bs-parent="#termsAccordion">
                    <div class="accordion-body">
                        Disputes are resolved under Manthari’s chosen jurisdiction, unless otherwise agreed.
                    </div>
                </div>
            </div>

        </div>
    </div>
</section>

            <section class="shipping-policy mt-5">
                    <h2 class="script mt-60">Shipping Policy</h2>
                    <p class="contact__sub">This is how we work..</p>

                    <ul class="shipping-list">
                    <li>Manthari ships bulk towel orders globally using sea (FCL/LCL), air, or international courier as appropriate.</li>
                    <li>Standard shipping terms are FOB (Free On Board) or EXW (Ex-Works); CIF or others can be arranged if agreed.</li>
                    <li>Shipping timelines and available freight options are specified in each contract and depend on production and destination.</li>
                    <li>Buyers receive full export documentation (invoice, packing list, bill of lading, certificate of origin if needed).</li>
                    <li>Freight, insurance, import clearance, and local delivery at destination are the buyer’s responsibility unless agreed otherwise.</li>
                    </ul>
            </section>


        </div>
    </section>

    <!-- footer Start-->
    <?php include 'assets/includes/footer.php'; ?>
    <!-- footer End -->

    <script>
        const form = document.querySelector(".contact__form");
        const submitBtn = document.getElementById("submitBtn");
        const btnText = submitBtn.querySelector(".btn-text");
        const spinner = submitBtn.querySelector(".spinner-border");

        form.addEventListener("submit", function () {
            // Disable the button
            submitBtn.disabled = true;

            // Show spinner, hide text
            btnText.textContent = "Submitting...";
            spinner.classList.remove("d-none");
        });
    </script>



    <!-- bootstrap script -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI"
        crossorigin="anonymous"></script>

    <!-- Slider code -->
        <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>

        <script>
        // Thumbnail slider
        const thumbSlider = new Swiper(".thumb-slider", {
            spaceBetween: 10,
            slidesPerView: 3,
            freeMode: true,
            watchSlidesProgress: true,
        });

        // Main slider
        const mainSlider = new Swiper(".main-slider", {
            spaceBetween: 10,
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            thumbs: {
                swiper: thumbSlider,
            },
        });
        </script>

    <!-- AOS -->
    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    <script>
        AOS.init({
            // Disable AOS on mobile devices
            disable: function () {
                return window.innerWidth < 600; // true if screen width < 768px
            }
        });
    </script>
</body>

</html>