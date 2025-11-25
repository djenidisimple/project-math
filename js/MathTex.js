let mySidebar = document.querySelector("#mySidebar");
let btn = document.querySelector("#menu");
function Bar(){
    if (mySidebar.style.display == 'none') {
        mySidebar.style.display = "block";
    }else{
        mySidebar.style.display = "none";
    }
}
        var toggler = document.getElementsByClassName("show");
        var i;
        
        for (i = 0; i < toggler.length; i++) {
          toggler[i].addEventListener("click", function() {
            this.parentElement.querySelector(".nested").classList.toggle("active");
            this.classList.toggle("show-down");
          });
        }
function newPage() {
  let chemin = window.location.pathname;
  if (chemin.includes("Math/resoudre/index.html")) {
    location.replace("NombrePremier.html");  
  } else if (chemin.includes("Math/resoudre/NombrePremier.html")){
    location.replace("index.html");
  } else if (chemin.includes("Math/index.html")) {
    location.replace("Lesson/stat/index.html");  
  } else {
    location.replace("404.html");
  }
}
function second() {
  location.replace("second.html");
}
function show() {
  let btn = document.querySelector(".stat");
  btn.style.display = "inline-block";
}