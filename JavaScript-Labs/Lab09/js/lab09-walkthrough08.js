function checkForEmptyFields(e) {
   var errorArea = document.getElementById("errors");
   var fields = e.currentTarget.querySelectorAll("input[type=text], input[type=password]");
   var missing = [];

   errorArea.textContent = "";
   errorArea.className = "hidden";
   for (var i = 0; i < fields.length; i++) {
      if (fields[i].value.trim() === "") {
         missing.push(fields[i].id);
      }
   }

   if (missing.length > 0) {
      e.preventDefault();
      var message = document.createElement("p");
      message.textContent = "The following fields can't be empty: " + missing.join(", ");
      errorArea.appendChild(message);
      errorArea.className = "visible";
   }
}

window.addEventListener("load", function () {
   document.getElementById("sampleForm").addEventListener("submit", checkForEmptyFields);
});
