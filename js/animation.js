const canvas = document.querySelector("#canvas");
const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    function getRandomColor() {
        return `#${Math.floor(Math.random()*16777215).toString(16)}`;
    }
    for(let i = 0;i < 100;i++){
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        let radius;
        if (window.matchMedia("(max-width: 700px)").matches) { // If media query matches
            radius = Math.random() * 55;
          } else {
            radius = Math.random() * 100;
        }
        const color = getRandomColor();
        ctx.beginPath();
        // setTimeout(ctx.clearRect(0,0,canvas.width,canvas.height),5000)
        // ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.arc(x, y, radius, 0, 2 * Math.PI);
        ctx.fillStyle = color;
        ctx.fill();
    }
const typewrite = document.querySelector(".typewrite");  
let time = 0; 
let animate = setInterval(() => {
        time++;
        console.log(time);
        if (time == 12) {
            console.log("ok!");
            typewrite.style.animation = "none";
            setTimeout(() => {
                typewrite.style.animation = "clearText 12s steps(50) infinite";
            }, 2000);
            typewrite.style.animationPlayState = "paused";
        } else if (time == 24){
            let count = 0;
            count++;
            setTimeout(() => {
                console.log(count);
                typewrite.style.animation = "typing 12s steps(50) infinite";
                if (count == 2) {
                    console.log("hello words");
                }
                time = 0;
            }, 2000);         
        }
    }, 1000);