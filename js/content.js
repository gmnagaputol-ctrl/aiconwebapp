(function () {
  "use strict";

  var DEFAULT_CONTENT = {
    siteName: "Aicon",
    hero: {
      eyebrow: "Open today 09:00 – 18:00",
      headline: "Climate Control<br><em class=\"accent\">Engineered</em> for Efficiency.",
      lede: "Premium air conditioning systems and replacement parts — professional-grade performance for residential and commercial spaces. Expert installation and support included.",
      image: "assets/hero-ac.svg",
      stats: [
        { value: "4.9", label: "★ average rating" },
        { value: "15 min", label: "average service call" },
        { value: "28k+", label: "systems installed" }
      ]
    },
    services: [
      {
        id: "maint-1",
        title: "Annual Maintenance Plan",
        description: "Year-round priority service, 2 tune-ups per year, 15% parts discount, and waived trip fees.",
        price: "from $299/year",
        badge: "Most Popular"
      },
      {
        id: "maint-2",
        title: "One-Time Cleaning Service",
        description: "Complete system cleaning, coil treatment, and performance optimization.",
        price: "from $149",
        badge: "One-Time"
      },
      {
        id: "maint-3",
        title: "Emergency Repair",
        description: "24/7 emergency response, genuine parts, and same-day service availability.",
        price: "from $199",
        badge: "Emergency"
      }
    ],
    addresses: [
      {
        id: "addr-1",
        label: "Head Office",
        street: "123 Climate Street",
        city: "City Center",
        region: "Metro Area",
        postal: "MC 12345",
        phone: "(555) 123-4567"
      },
      {
        id: "addr-2",
        label: "Service Center",
        street: "456 Cooling Avenue",
        city: "Industrial Zone",
        region: "",
        postal: "MC 54321",
        phone: "(555) 010-1955"
      }
    ],
    booking: {
      title: "Schedule Service",
      intro: "Book your maintenance or repair service online.",
      formFields: [
        { name: "name", label: "Your Name", type: "text", required: true, placeholder: "Alex" },
        { name: "phone", label: "Phone", type: "tel", required: true, placeholder: "+1 555 000 0000" },
        { name: "address", label: "Preferred Location", type: "select", required: true, options: [] },
        { name: "service", label: "Service Type", type: "select", required: true, options: [] },
        { name: "note", label: "Additional Notes", type: "textarea", placeholder: "Details about your system…" }
      ]
    },
    products: [
      {
        id: "indoor",
        name: "Indoor Units",
        items: [
          {
            id: "ac1",
            title: "Wall-Mounted 21°C",
            price: "from $1,299",
            image: "assets/part-indoor-1.svg",
            description: "21,000 BTU wall-mounted cooling. Whisper-quiet operation at 19 dB. WiFi enabled with smart scheduling.",
            tags: [ { text: "Best seller", type: "" }, { text: "WiFi enabled", type: "new" } ]
          },
          {
            id: "ac2",
            title: "Ceiling Cassette 18°C",
            price: "from $1,499",
            image: "assets/part-indoor-2.svg",
            description: "4-way cassettes for even air distribution. 18,000 BTU. Ideal for open-plan offices.",
            tags: [ { text: "Efficient", type: "" }, { text: "4-way flow", type: "new" } ]
          },
          {
            id: "ac3",
            title: "Window Unit 24°C",
            price: "from $899",
            image: "assets/part-indoor-3.svg",
            description: "Compact window unit, 24,000 BTU. Easy install, reliable performance. Perfect for bedrooms.",
            tags: [ { text: "Value pick", type: "" } ]
          },
          {
            id: "ac4",
            title: "Smart Cassette",
            price: "from $1,699",
            image: "assets/part-indoor-4.svg",
            description: "Intelligent humidity control. Auto-clean mode. Ultra-slim profile for suspended ceilings.",
            tags: [ { text: "Premium", type: "" } ]
          }
        ]
      },
      {
        id: "outdoor",
        name: "Outdoor Units",
        items: [
          {
            id: "ac5",
            title: "Outdoor Condenser 36°C",
            price: "from $1,199",
            image: "assets/part-outdoor-1.svg",
            description: "High-efficiency compressor. Low noise level < 45 dB. R32 refrigerant. Direct-drive fan.",
            tags: [ { text: "Quiet", type: "" } ]
          },
          {
            id: "ac6",
            title: "Compact Outdoor Unit",
            price: "from $999",
            image: "assets/part-outdoor-1.svg",
            description: "Space-saving design. Same high performance in a smaller footprint.",
            tags: [ { text: "Space-saving", type: "" } ]
          }
        ]
      },
      {
        id: "compressor",
        name: "Compressors",
        items: [
          {
            id: "ac7",
            title: "Rotary Compressor 3.5kW",
            price: "from $699",
            image: "assets/part-compressor-1.svg",
            description: "High-efficiency rotary compressor. 3.5kW output. Reliable performance for split systems.",
            tags: [ { text: "Reliable", type: "" } ]
          },
          {
            id: "ac8",
            title: "Scroll Compressor 5.0kW",
            price: "from $899",
            image: "assets/part-compressor-2.svg",
            description: "Scroll technology for smooth operation. 5.0kW output. Ideal for commercial applications.",
            tags: [ { text: "High-performance", type: "" } ]
          },
          {
            id: "ac9",
            title: "Twin Rotary 7.5kW",
            price: "from $1,299",
            image: "assets/part-compressor-3.svg",
            description: "Dual-rotor design for reduced vibration. 7.5kW output. Heavy-duty construction.",
            tags: [ { text: "Heavy-duty", type: "" } ]
          }
        ]
      },
      {
        id: "motor",
        name: "Fan Motors",
        items: [
          {
            id: "ac10",
            title: "DC Fan Motor",
            price: "from $249",
            image: "assets/part-motor-1.svg",
            description: "Energy-efficient DC motor. Variable speed. Universal fit for most split-system outdoor units.",
            tags: [ { text: "Energy saving", type: "" } ]
          },
          {
            id: "ac11",
            title: "AC Induction Motor",
            price: "from $199",
            image: "assets/part-motor-2.svg",
            description: "Standard AC induction motor. Durable construction. Direct replacement for legacy units.",
            tags: [ { text: "Standard", type: "" } ]
          },
          {
            id: "ac12",
            title: "Blower Motor",
            price: "from $329",
            image: "assets/part-motor-3.svg",
            description: "Cross-flow blower for indoor units. Quiet operation. Adjustable speed tap.",
            tags: [ { text: "Quiet", type: "" } ]
          },
          {
            id: "ac13",
            title: "Exhaust Fan Motor",
            price: "from $179",
            image: "assets/part-motor-4.svg",
            description: "Compact exhaust fan motor. Reliable performance. Easy installation.",
            tags: [ { text: "Compact", type: "" } ]
          }
        ]
      },
      {
        id: "pcb",
        name: "PCB Boards",
        items: [
          {
            id: "ac14",
            title: "Main Control PCB",
            price: "from $349",
            image: "assets/part-pcb-1.svg",
            description: "Full-feature main board. WiFi ready. Comprehensive diagnostics. fits most 12k-18k systems.",
            tags: [ { text: "Feature-rich", type: "" } ]
          },
          {
            id: "ac15",
            title: "Inverter PCB",
            price: "from $449",
            image: "assets/part-pcb-2.svg",
            description: "Inverter control board. Precise temperature regulation. Soft-start technology.",
            tags: [ { text: "Inverter", type: "" } ]
          },
          {
            id: "ac16",
            title: "Sensor PCB",
            price: "from $189",
            image: "assets/part-pcb-3.svg",
            description: "Temperature and pressure sensor board. Plug-and-play replacement. Factory-calibrated.",
            tags: [ { text: "Sensor", type: "" } ]
          }
        ]
      }
    ]
  };

  // Helper for localStorage content
  window.AiconContent = {
    get: function () {
      var saved = localStorage.getItem("aicon_content");
      if (saved) {
        try { return JSON.parse(saved); } catch (e) {}
      }
      return DEFAULT_CONTENT;
    },
    save: function (data) {
      localStorage.setItem("aicon_content", JSON.stringify(data));
    },
    reset: function () {
      localStorage.removeItem("aicon_content");
    },
    getDefaults: function () {
      return JSON.parse(JSON.stringify(DEFAULT_CONTENT));
    }
  };
})();