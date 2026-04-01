let links = document.querySelectorAll(".nav-link");

links.forEach(link => {
  link.addEventListener("click", function () {
    
    // يشيل active من الكل
    links.forEach(l => l.classList.remove("active"));
    
    // يحط active على اللي اتداس عليه
    this.classList.add("active");
  });
});
