var boxClass = "movingDiv";
var box; // Shared with the page for the final scope experiment.
function outputBox(num) {
    box = "<div class='" + boxClass + "' id='div" + num + "'>";
    box += "This is div " + num + "</div>";
    return box;
}
