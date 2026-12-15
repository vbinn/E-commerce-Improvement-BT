/* =========================================================
   TRANG CHỦ – render danh sách sản phẩm bằng jQuery
   ========================================================= */
$(function () {
    var currentCat = "all";

    /* Thẻ sản phẩm: nhãn % góc trái, New/Best seller góc phải,
       sao đánh giá (star-rating), giá, thanh kho (progress) */
    function cardHtml(p) {
        return '' +
            '<div class="col-xs-6 col-sm-4 col-md-3 product-col">' +
            '  <div class="product-card">' +
            '    <a href="chi-tiet.html?id=' + p.id + '" class="product-thumb">' +
            '      <img src="images/' + p.id + '.png" alt="' + p.name + '">' +
                   discountHtml(p) + tagHtml(p) +
            '    </a>' +
            '    <div class="product-body">' +
            '      <a href="chi-tiet.html?id=' + p.id + '" class="product-name">' + p.name + '</a>' +
            '      <div class="product-rating">' + ratingHtml(p.rating) +
            '        <span class="review-count">(' + p.reviews + ')</span></div>' +
            '      <div class="product-price"><span class="price">' + formatVND(p.price) + '</span>' +
                     (p.oldPrice > p.price ? '<del>' + formatVND(p.oldPrice) + '</del>' : '') + '</div>' +
                   stockHtml(p) +
            '      <button class="btn btn-block btn-add js-add" data-id="' + p.id + '">' +
            '        <span class="glyphicon glyphicon-plus"></span> Thêm vào giỏ</button>' +
            '    </div>' +
            '  </div>' +
            '</div>';
    }

    function render() {
        var keyword = $.trim($("#searchBox").val()).toLowerCase();
        var list = $.grep(PRODUCTS, function (p) {
            var okCat = currentCat === "all" || p.category === currentCat;
            var okKey = !keyword || p.name.toLowerCase().indexOf(keyword) >= 0;
            return okCat && okKey;
        });
        var $list = $("#productList").empty();
        $.each(list, function (i, p) { $list.append(cardHtml(p)); });
        $("#emptyMsg").toggle(list.length === 0);

        // Khởi tạo bootstrap-star-rating cho các ô vừa render
        $list.find(".rating-display").rating(RATING_VI);
        renderCountdowns();
    }

    // Tab danh mục
    $.each(CATEGORIES, function (key, label) {
        $("#categoryTabs").append('<li' + (key === "all" ? ' class="active"' : '') +
            '><a href="#" data-cat="' + key + '">' + label + '</a></li>');
    });
    $("#categoryTabs").on("click", "a", function (e) {
        e.preventDefault();
        currentCat = $(this).data("cat");
        $(this).parent().addClass("active").siblings().removeClass("active");
        render();
    });

    $("#searchBox").on("input", render);

    $("#productList").on("click", ".js-add", function () {
        var p = findProduct($(this).data("id"));
        Cart.add(p.id, 1);
        toast("Đã thêm “" + p.name + "” vào giỏ");
    });

    render();
    startCountdowns();
    Cart.bind();
});
