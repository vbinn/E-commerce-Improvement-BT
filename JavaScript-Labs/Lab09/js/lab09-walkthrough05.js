
// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

window.addEventListener("load", function () {
   var boxes = document.querySelectorAll(".movingDiv");
   for (var i = 0; i < boxes.length; i++) {
      boxes[i].addEventListener("mouseover", function (e) {
         alert("triggered by " + e.target.id);
      });
   }
});
