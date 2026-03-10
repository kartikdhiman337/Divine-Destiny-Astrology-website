# 🌌 Divine Destiny | Professional Astrology Consultation Website

Divine Destiny is a premium, fully responsive astrology consultation website designed with a mystical and modern aesthetic. It features a clean UI, smooth animations, and a direct-to-WhatsApp booking system tailored for professional astrologers.

---

## ✨ Features

* **Premium UI/UX:** A high-end cosmic theme using deep purples, dark blues, and golden accents.
* **Fully Responsive:** Optimized for all devices—from small mobile screens (480px) to large desktops (1200px+).
* **Interactive Elements:**
    * Floating Zodiac icons and particle background effects.
    * Scroll-reveal animations using the `Intersection Observer API`.
    * Smooth accordion-style FAQ section.
    * Auto-sliding client testimonials carousel.
* **WhatsApp Automation:** Integrated booking form that automatically generates a pre-filled WhatsApp message for instant consultation.
* **Performance Focused:** Built with vanilla HTML5, CSS3, and JavaScript—no heavy frameworks, ensuring lightning-fast load times.

---

## 🛠️ Built With

* **HTML5:** Semantic structure for better SEO.
* **CSS3:** Modern layouts using **Flexbox** and **CSS Grid**.
* **JavaScript:** Vanilla JS for custom animations and form logic.
* **Google Fonts:** 'Playfair Display' (Headings) & 'Poppins' (Body).
* **FontAwesome:** High-quality spiritual and social icons.

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps:

1.  **Clone the Repo:**
    ```bash
    git clone [https://github.com/your-username/divine-destiny-astrology.git](https://github.com/your-username/divine-destiny-astrology.git)
    ```
2.  **Open the Project:**
    Simply open the `index.html` file in any modern web browser.

---

## ⚙️ Configuration (Crucial)

To receive messages on your own WhatsApp account, follow these steps:

1.  Open `script.js`.
2.  Locate the `WHATSAPP_NUMBER` variable on **Line 120**.
3.  Replace the placeholder number with your own, including the country code (without the `+` sign).
    ```javascript
    const WHATSAPP_NUMBER = "91XXXXXXXXXX"; 
    ```

---

## 📂 Project Structure

```text
/project
│
├── index.html        # Main landing page structure
├── style.css         # Custom styling and animations
├── script.js        # Form logic, menu, and scroll effects
└── /images           # Folder for astrologer photos and assets