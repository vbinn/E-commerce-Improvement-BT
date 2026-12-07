/* code goes here */
function simpleHandler(event) {
alert("button was clicked");
}
var btn = document.getElementById("testButton");
btn.addEventListener("click", simpleHandler); 
var img = document.getElementById("mainImage");
/* changes the style of the image when it is moused over */
img.addEventListener("mouseover", function (event) {
img.className = "makeItGray";
});
/* remove the styling when mouse leaves image */
img.addEventListener("mouseout", function (event) {
img.className = "makeItNormal";
});
var content = document.getElementById("content");
if (btn.innerHTML == "Hide") {
content.style.display = "none";
btn.innerHTML = "Show";
content.className = "makeItDisappear";
// change the display mode after a 1000 millisecond delay
setTimeout(function(){
content.style.display = "none";
},1000);                
}
else {
content.style.display = "block";
btn.innerHTML = "Hide";
// change the class after a 500 millisecond delay  
setTimeout(function(){
content.className = "makeItNormal";
},500); 
}    
