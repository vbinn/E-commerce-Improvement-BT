$(function () {
    function movePreview(e) {
        $("#preview").css({ top: e.pageY - 10, left: e.pageX + 30 });
    }

    $("figure img").on("mouseenter", function (e) {
        var preview = $("<div>", { id: "preview" });
        $("<img>", { src: this.src.replace("/small/", "/medium/"), alt: this.alt }).appendTo(preview);
        $("<p>").text(this.alt).appendTo(preview);
        preview.appendTo("body");
        movePreview(e);
        $(this).addClass("gray");
        preview.hide().fadeIn(1000);
    }).on("mousemove", movePreview).on("mouseleave", function () {
        $(this).removeClass("gray");
        $("#preview").remove();
    });
});
