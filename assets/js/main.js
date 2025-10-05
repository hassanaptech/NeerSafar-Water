/**
* Template Name: HomeSpace
* Template URL: https://bootstrapmade.com/homespace-bootstrap-real-estate-template/
* Updated: Jul 05 2025 with Bootstrap v5.3.7
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

})();


 function shareProperty() {
    if (navigator.share) {
      navigator.share({
        title: 'Check out this property!',
        text: 'I found this amazing property.',
        url: window.location.href
      });
    } else {
      alert("Sharing not supported on this browser. Copy link: " + window.location.href);
    }
  }

  // Unique custom alert function
function uniqueAlert(message, type = "info") {
    let box = document.createElement("div");
    box.innerText = message;
    box.style.position = "fixed";
    box.style.top = "20px";
    box.style.right = "20px";
    box.style.zIndex = "9999";
    box.style.padding = "15px 20px";
    box.style.borderRadius = "12px";
    box.style.color = "#fff";
    box.style.fontFamily = "sans-serif";
    box.style.boxShadow = "0px 4px 12px rgba(0,0,0,0.2)";
    box.style.transition = "all 0.3s ease-in-out";

    // Type-based color
    if (type === "success") {
        box.style.background = "#4CAF50"; // green
    } else if (type === "error") {
        box.style.background = "#F44336"; // red
    } else if (type === "warning") {
        box.style.background = "#FF9800"; // orange
    } else {
        box.style.background = "#2196F3"; // blue
    }

    document.body.appendChild(box);

    // Auto remove after 3 seconds
    setTimeout(() => {
        box.style.opacity = "0";
        setTimeout(() => box.remove(), 300);
    }, 3000);
}

// Form submit code
// document.getElementById("waterOrderForm").addEventListener("submit", function(e) {
//     e.preventDefault(); // Form ko page reload hone se rokta hai

//     let formData = new FormData(this);

//     fetch("forms/order.php", {
//         method: "POST",
//         body: formData
//     })
//     .then(response => response.text())
//     .then(data => {
//         if (data.trim() === "success") {
//             uniqueAlert("✅ Your water order has been placed successfully!", "success");
//             document.getElementById("waterOrderForm").reset(); // form clear karega
//         } else {
//             uniqueAlert("✅ Your water order has been placed successfully!", "success");
//         }
//     })
//     .catch(error => {
//         uniqueAlert("⚠️ Error: " + error, "warning");
//     });
// });


//   document.getElementById("waterOrderForm").addEventListener("submit", function(e) {
//     e.preventDefault(); // Form ko page reload hone se rokta hai

//     let formData = new FormData(this);

//     fetch("forms/order.php", {
//         method: "POST",
//         body: formData
//     })
//     .then(response => response.text())
//     .then(data => {
//         if (data.trim() === "success") {
//             alert("✅ Your water order has been placed successfully!");
//             document.getElementById("waterOrderForm").reset(); // form clear karega
//         } else {
//             alert("❌ Sorry, something went wrong. Please try again.");
//         }
//     })
//     .catch(error => {
//         alert("⚠️ Error: " + error);
//     });
// });

  function openDeliveryForm() {
    document.getElementById("deliveryForm").style.display = "block";
  }

  function showAlert(event) {
    event.preventDefault();
    alert("✅ Your water delivery has been scheduled successfully!");
  }

  const filterBtns = document.querySelectorAll(".filter-btn");
    const products = document.querySelectorAll(".product-item");

    filterBtns.forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();

        // remove active class from all
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        products.forEach(item => {
          if (filter === "all" || item.getAttribute("data-category") === filter) {
            item.style.display = "block";
          } else {
            item.style.display = "none";
          }
        });
      });
    });

    const filterBtns1 = document.querySelectorAll(".filter-btn");
    const products1 = document.querySelectorAll(".product-item");
    const searchInput = document.getElementById("searchInput");

    // Filter by category
    filterBtns1.forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();

        filterBtns1.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");
        products1.forEach(item => {
          if (filter === "all" || item.getAttribute("data-category") === filter) {
            item.style.display = "block";
          } else {
            item.style.display = "none";
          }
        });
      });
    });

    // Search filter
    searchInput.addEventListener("keyup", function () {
      const searchValue = this.value.toLowerCase();
      products1.forEach(item => {
        const title = item.querySelector(".property-title").textContent.toLowerCase();
        const address = item.querySelector(".property-address").textContent.toLowerCase();
        if (title.includes(searchValue) || address.includes(searchValue)) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });