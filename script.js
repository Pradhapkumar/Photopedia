
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const messageBox = document.getElementById("form-message");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    
    messageBox.textContent = "✅ Your application has been sent successfully! Please wait patiently. Our admin will contact you within 1 hour.";
    messageBox.className = " "; 
    messageBox.classList.remove("hidden");

    
    form.reset();


    setTimeout(() => {
      messageBox.classList.add("hidden");
    }, 5000);
  });
});
