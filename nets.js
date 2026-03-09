const sidecarousel = document.getElementById("sidecarousel");
function sideCarousel(direction){
 const scrollAmount=300;
 sidecarousel.scrollLeft += direction*scrollAmount;
}

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const btn = item.querySelector(".faq-question");
  const icon = item.querySelector(".icons");

  btn.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

   
    faqItems.forEach(i => {
      i.classList.remove("active");
      i.querySelector(".icons").textContent = "+";
    });

    // Open clicked if it wasn't already open
    if (!isActive) {
      item.classList.add("active");
      icon.textContent = "✕";
    }
  });
});
