/* =========================================================
   TRANG CHI TIẾT SẢN PHẨM
   - xZoom: ảnh chính + ảnh nhỏ (thumbnail) để chọn, rê chuột để zoom
   - bootstrap-star-rating: hiển thị điểm trung bình + form đánh giá
   - Bootstrap progress: trạng thái kho
   ========================================================= */
$(function () {
    var params = new URLSearchParams(window.location.search);
    var p = findProduct(params.get("id")) || PRODUCTS[0];

    /* ---------- 1. Thông tin cơ bản ---------- */
    document.title = p.name + " – Mộc Roastery";
    $("#bcCategory").text(CATEGORIES[p.category]);
    $("#bcName, #pName").text(p.name);
    $("#pPrice").text(formatVND(p.price));
    if (p.oldPrice > p.price) {
        $("#pOld").text(formatVND(p.oldPrice));
        $("#pDiscountLabel").text("-" + discountPercent(p) + "%");
    }
    $("#pSold").text(p.sold);
    $("#pReviews").text(p.reviews);
    $("#pShort").text(p.short);
    $("#pDesc").text(p.short + " Mộc Roastery rang theo mẻ nhỏ 5kg trên máy rang trống, " +
        "ghi ngày rang trên từng túi và chỉ giao trong vòng 7 ngày sau rang để bạn thưởng thức hương vị tươi nhất.");
    $("#pStock").html(stockHtml(p));
    $("#mainDiscount").html(discountHtml(p));
    $("#mainTag").html(tagHtml(p));

    /* ---------- 2. Thư viện ảnh xZoom ---------- */
    // Sản phẩm có bộ ảnh riêng thì dùng, không thì dùng ảnh sản phẩm + ảnh ly cà phê minh hoạ
    var gallery = p.gallery || [p.id, "detail-4"];
    var first = gallery[0];
    $("#xzoomMain")
        .attr("src", "images/" + first + ".png")          // ảnh xem trước (500px)
        .attr("xoriginal", "images/" + first + "-lg.png")  // ảnh gốc để zoom (1000–1200px)
        .attr("alt", p.name);

    $.each(gallery, function (i, name) {
        $("#xzoomThumbs").append(
            '<a href="images/' + name + '-lg.png">' +
            '<img class="xzoom-gallery' + (i === 0 ? ' xactive' : '') + '" width="80" ' +
            'src="images/' + name + '.png" xpreview="images/' + name + '.png" title="' + p.name + ' – ảnh ' + (i + 1) + '">' +
            '</a>');
    });

    var isMobile = $(window).width() < 768;
    $(".xzoom, .xzoom-gallery").xzoom({
        position: isMobile ? "inside" : "right", // màn hình nhỏ: zoom ngay trong ảnh
        mposition: "fullscreen",
        tint: "#3b2414",
        tintOpacity: 0.25,
        Xoffset: 15,
        bg: true,              // nền mờ của ảnh lớn khi zoom
        title: false,
        hover: false,          // phải bấm vào thumbnail mới đổi ảnh
        defaultScale: isMobile ? 0.6 : 0
    });

    /* ---------- 3. Sao đánh giá (thay cho glyphicon-star) ---------- */
    $("#pRating").html(ratingHtml(p.rating));
    $("#avgScore").text(p.rating.toFixed(1));
    $("#avgStars").html(ratingHtml(p.rating, "rating-lg"));
    $("#avgCount").text(p.reviews);
    $(".rating-display").rating(RATING_VI);
    $(".rating-lg").rating("refresh", { size: "md" });

    // Ô chọn sao trong form đánh giá (cho phép click)
    $("#myRating").rating($.extend({}, RATING_VI, { size: "sm", showClear: true, showCaption: true }));

    var reviews = [
        { name: "Minh Anh", rating: 5, text: "Thơm mùi cam rất rõ, pha V60 ngon xuất sắc. Giao hàng nhanh, túi có ngày rang." },
        { name: "Hoàng Long", rating: 4.5, text: "Vị chua thanh dễ uống, hậu ngọt. Sẽ mua lại loại 500g." },
        { name: "Thu Trang", rating: 4, text: "Đóng gói đẹp, có van một chiều. Mình thích uống đậm hơn chút nên trừ nửa sao." }
    ];

    function reviewHtml(r) {
        return '<div class="review-item">' +
            '<div class="review-head"><b>' + $("<div>").text(r.name).html() + '</b> ' + ratingHtml(r.rating) + '</div>' +
            '<p>' + $("<div>").text(r.text).html() + '</p></div>';
    }

    $.each(reviews, function (i, r) { $("#reviewList").append(reviewHtml(r)); });
    $("#reviewList .rating-display").rating(RATING_VI);

    $("#reviewForm").on("submit", function (e) {
        e.preventDefault();
        var val = parseFloat($("#myRating").val()) || 0;
        if (val === 0) { toast("Vui lòng chọn số sao trước khi gửi"); return; }
        var $item = $(reviewHtml({ name: $("#rvName").val(), rating: val, text: $("#rvText").val() }));
        $("#reviewList").prepend($item.hide());
        $item.find(".rating-display").rating(RATING_VI);
        $item.slideDown(250);
        $("#avgCount").text(++p.reviews);
        $("#pReviews").text(p.reviews);
        this.reset();
        $("#myRating").rating("reset");
        toast("Cảm ơn bạn đã đánh giá!");
    });

    $(".js-goto-reviews").on("click", function (e) {
        e.preventDefault();
        $('.detail-tabs a[href="#tabReviews"]').tab("show");
        $("html, body").animate({ scrollTop: $(".detail-tabs").offset().top - 70 }, 300);
    });

    /* ---------- 4. Số lượng + giỏ hàng ---------- */
    function getQty() { return Math.max(1, parseInt($("#qty").val(), 10) || 1); }
    $("#qtyMinus").on("click", function () { $("#qty").val(Math.max(1, getQty() - 1)); });
    $("#qtyPlus").on("click", function () { $("#qty").val(getQty() + 1); });
    $("#btnAdd").on("click", function () {
        Cart.add(p.id, getQty());
        toast("Đã thêm " + getQty() + " × “" + p.name + "” vào giỏ");
    });
    $("#btnBuy").on("click", function () {
        Cart.add(p.id, getQty());
        $("#cartModal").modal("show");
    });

    /* ---------- 5. Sản phẩm liên quan ---------- */
    var related = $.grep(PRODUCTS, function (x) { return x.id !== p.id; }).slice(0, 4);
    $.each(related, function (i, x) {
        $("#related").append(
            '<div class="col-xs-6 col-sm-3"><a class="product-card mini" href="chi-tiet.html?id=' + x.id + '">' +
            '<div class="product-thumb"><img src="images/' + x.id + '.png" alt="">' + discountHtml(x) + tagHtml(x) + '</div>' +
            '<div class="product-body"><div class="product-name">' + x.name + '</div>' + ratingHtml(x.rating) +
            '<div class="product-price"><span class="price">' + formatVND(x.price) + '</span></div></div></a></div>');
    });
    $("#related .rating-display").rating(RATING_VI);

    startCountdowns();
    Cart.bind();
});
