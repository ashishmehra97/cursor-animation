const cursor = document.querySelector(".cursor");
var timeout;

document.addEventListener("mousemove", (e)=>{
    let x = e.pageX;
    let y = e.pageY;
    cursor.style.top = y + "px";
    cursor.style.left = x + "px";
    cursor.style.display = "block";
});

document.addEventListener("mouseleave", (e)=>{
    cursor.style.display = "none";
});