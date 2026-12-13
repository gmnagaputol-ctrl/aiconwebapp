(function () {
  "use strict";

  /* Mobile nav */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Menu tabs */
  var tabs = document.querySelectorAll(".tab");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      document.querySelectorAll(".menu-panel").forEach(function (panel) {
        var show = panel.id === "panel-" + tab.dataset.tab;
        panel.classList.toggle("is-active", show);
        panel.hidden = !show;
      });
    });
  });

  /* Scroll reveal */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-shown");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-shown"); });
  }

  /* Back to top */
  var toTop = document.getElementById("toTop");
  var onScroll = function () {
    toTop.classList.toggle("is-visible", window.scrollY > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* Order form (front-end demo) */
  var form = document.getElementById("orderForm");
  var msg = document.getElementById("formMsg");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      if (!name || !phone) {
        msg.textContent = "Please fill in your name and phone number.";
        msg.classList.add("error");
        return;
      }
      msg.classList.remove("error");
      msg.textContent = "Thanks, " + name + "! We'll call you back within 5 minutes to confirm your order.";
      form.reset();
    });
  }

  /* Booking form */
  var bookingForm = document.getElementById("bookingForm");
  var bookingMsg = document.getElementById("bookingMsg");
  if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = bookingForm.name.value.trim();
      var phone = bookingForm.phone.value.trim();
      var address = bookingForm.address.value;
      var barangay = bookingForm.barangay ? bookingForm.barangay.value : '';
      var service = bookingForm.service.value;
      var landmark = bookingForm.landmark ? bookingForm.landmark.value.trim() : '';
      if (!name || !phone || !address || !barangay || !service) {
        bookingMsg.textContent = "Please fill in all required fields.";
        bookingMsg.classList.add("error");
        return;
      }
      if (!landmark) {
        bookingMsg.textContent = "Please provide a landmark or reference location.";
        bookingMsg.classList.add("error");
        return;
      }
      bookingMsg.classList.remove("error");
      bookingMsg.textContent = "Thanks, " + name + "! We'll contact you at " + phone + " to schedule your " + service + " appointment.";
      bookingForm.reset();
    });
  }
})();