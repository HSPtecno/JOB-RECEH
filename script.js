   const menuBtn = document.getElementById("menu-btn");
   const mobileMenu = document.getElementById("mobile-menu");
   const header = document.getElementById("header");

   menuBtn.addEventListener("click", () => {
    const expanded =
     menuBtn.getAttribute("aria-expanded") === "true" ? "false" : "true";
    menuBtn.setAttribute("aria-expanded", expanded);
    mobileMenu.classList.toggle("hidden");
   });

   // Change header background on scroll for better UX
   window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
     header.classList.add(
      "bg-white",
      "shadow-xl",
      "backdrop-blur-md",
      "bg-opacity-90"
     );
    } else {
     header.classList.remove(
      "bg-white",
      "shadow-xl",
      "backdrop-blur-md",
      "bg-opacity-90"
     );
    }
   });

   // Smooth scroll for anchor links (native in modern browsers, fallback)
   document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
     e.preventDefault();
     const target = document.querySelector(this.getAttribute("href"));
     if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      // Close mobile menu on link click
      if (!mobileMenu.classList.contains("hidden")) {
       mobileMenu.classList.add("hidden");
       menuBtn.setAttribute("aria-expanded", "false");
      }
     }
    });
   });
