<script>
    // Simple JS Validation & feedback
    document.getElementById("contactForm").addEventListener("submit", function(e) {
      const email = this.email.value.trim();
      const name = this.name.value.trim();
      const message = this.message.value.trim();
      const msgEl = document.getElementById("formMessage");

      if (!name  !email  !message) {
        e.preventDefault();
        msgEl.textContent = "⚠️ Please fill all fields!";
        msgEl.style.color = "red";
      } else {
        msgEl.textContent = "✅ Sending...";
        msgEl.style.color = "limegreen";
      }
    });
  </script>