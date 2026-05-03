document.addEventListener("DOMContentLoaded" , function () {
  const btn =
  document.getElementById("themeToggle");
  
  if (btn) {
  btn.onclick = function () {
    document.body.classList.toggle("theme2");
   };
  }
});

document.addEventListener("DOMContentLoaded" , function () {
   const searchInput =
  document.getElementById("searchInput");
   const cards =
  document.querySelectorAll(".game-card");
   
    searchInput.addEventListener("keyup" , function () {
      
      const searchValue =
  searchInput.Value.toLowerCase();
    
    cards.forEach(function (card) {
      
      const gameName =
  card.getAttribute("data-name").toLowerCase();
  
      if (gameName.includes(searchValue)) {
        card.style.display ="block";
      } else {
        card.style.display ="none";
      }

    });
   });
});

