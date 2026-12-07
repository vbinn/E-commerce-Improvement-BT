var daysOfWeek = ["Mon", "Tues", "Wed", "Thur", "Fri"];
daysOfWeek.push("Sat");
daysOfWeek.unshift("Sun");

document.write("<table border='1'><tr>");
for (var i = 0; i < daysOfWeek.length; i++) {
    var day = daysOfWeek[i];
    if (day.length > 3) day = "<em>" + day + "</em>";
    document.write("<th>" + day + "</th>");
}
document.write("</tr>");
for (var first = 1; first <= 30; first += daysOfWeek.length) {
    document.write("<tr>");
    for (var column = 0; column < daysOfWeek.length; column++) {
        var date = first + column;
        document.write("<td>" + (date <= 30 ? date : "") + "</td>");
    }
    document.write("</tr>");
}
document.write("</table>");
