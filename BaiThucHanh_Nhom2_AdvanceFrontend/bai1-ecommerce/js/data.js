/* =========================================================
   DỮ LIỆU SẢN PHẨM – Mộc Roastery (cà phê & cacao đặc sản)
   Loại hình kinh doanh tự chọn: cửa hàng cà phê rang xay đặc sản
   ========================================================= */
var PRODUCTS = [
    {
        id: "arabica-cau-dat",
        name: "Cà phê Arabica Cầu Đất rang Medium 250g",
        category: "ca-phe-hat",
        price: 185000, oldPrice: 210000,
        tag: "new",                       // new | best | ""
        rating: 4.5, reviews: 128,
        stock: 100, sold: 86,             // tổng số lượng flash sale / đã bán
        saleEndsIn: 2 * 3600 + 36 * 60 + 10, // giây còn lại của flash sale
        gallery: ["detail-1", "detail-2", "detail-3", "detail-4"],
        short: "Arabica trồng ở độ cao 1.500m tại Cầu Đất, sơ chế ướt, rang medium giữ trọn vị chua thanh của cam và hậu ngọt mật ong."
    },
    {
        id: "robusta-honey",
        name: "Cà phê Robusta Honey Đắk Lắk 500g",
        category: "ca-phe-hat",
        price: 165000, oldPrice: 195000,
        tag: "best",
        rating: 4.8, reviews: 342,
        stock: 600, sold: 412,
        saleEndsIn: 5 * 3600 + 12 * 60,
        short: "Robusta chín đỏ sơ chế honey, vị đậm, thơm hạt dẻ, hậu caramel – hợp pha phin và cà phê sữa."
    },
    {
        id: "espresso-blend",
        name: "Signature Espresso Blend 1kg",
        category: "ca-phe-hat",
        price: 420000, oldPrice: 480000,
        tag: "best",
        rating: 4.7, reviews: 210,
        stock: 200, sold: 64,
        saleEndsIn: 26 * 3600 + 5 * 60,
        short: "Phối trộn 70% Robusta – 30% Arabica, body dày, crema bền, dành cho máy pha espresso."
    },
    {
        id: "phin-giay",
        name: "Cà phê Phin Giấy – Hộp 10 gói × 15g",
        category: "ca-phe-pha-san",
        price: 89000, oldPrice: 99000,
        tag: "new",
        rating: 4.3, reviews: 57,
        stock: 300, sold: 4,
        saleEndsIn: 2 * 3600 + 36 * 60 + 10,
        short: "Túi lọc treo miệng ly tiện lợi, chỉ cần nước sôi – mang hương vị cà phê phin đi khắp nơi."
    },
    {
        id: "culi-robusta",
        name: "Cà phê Culi Robusta rang mộc 250g",
        category: "ca-phe-hat",
        price: 99000, oldPrice: 0,        // không giảm giá -> không hiện nhãn %
        tag: "",
        rating: 4.1, reviews: 33,
        stock: 150, sold: 40,
        saleEndsIn: 0,
        short: "Hạt culi tròn đều, rang mộc không tẩm, vị mạnh, đắng sạch cho người thích cà phê đậm."
    },
    {
        id: "cold-brew",
        name: "Cold Brew ủ lạnh 18 giờ – Chai 250ml",
        category: "ca-phe-pha-san",
        price: 45000, oldPrice: 55000,
        tag: "new",
        rating: 4.6, reviews: 89,
        stock: 120, sold: 109,
        saleEndsIn: 1 * 3600 + 3 * 60 + 40,
        short: "Ủ lạnh 18 giờ từ Arabica Cầu Đất, êm, ít đắng, bảo quản tủ lạnh 7 ngày."
    },
    {
        id: "cacao-lam-dong",
        name: "Bột Cacao Lâm Đồng nguyên chất 200g",
        category: "cacao",
        price: 120000, oldPrice: 150000,
        tag: "",
        rating: 4.4, reviews: 61,
        stock: 80, sold: 22,
        saleEndsIn: 8 * 3600,
        short: "Cacao lên men tự nhiên, xay mịn, không đường, không phụ gia – pha nóng hoặc làm bánh."
    },
    {
        id: "moka-cau-dat",
        name: "Cà phê Moka Cầu Đất 250g",
        category: "ca-phe-hat",
        price: 230000, oldPrice: 260000,
        tag: "best",
        rating: 4.9, reviews: 175,
        stock: 90, sold: 79,
        saleEndsIn: 3 * 3600 + 45 * 60,
        short: "Giống Moka quý hiếm, hương hoa và trái cây chín, vị thanh, hậu ngọt kéo dài."
    }
];

var CATEGORIES = {
    "all": "Tất cả",
    "ca-phe-hat": "Cà phê hạt",
    "ca-phe-pha-san": "Cà phê pha sẵn",
    "cacao": "Cacao"
};

/* ---------------- Hàm tiện ích dùng chung ---------------- */
function formatVND(n) {
    return n.toLocaleString("vi-VN") + " ₫";
}

function discountPercent(p) {
    if (!p.oldPrice || p.oldPrice <= p.price) return 0;
    return Math.round((p.oldPrice - p.price) / p.oldPrice * 100);
}

function findProduct(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
        if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
}

/* Nhãn góc phải: New hoặc Best seller */
function tagHtml(p) {
    if (p.tag === "new") return '<span class="badge-tag badge-new">New</span>';
    if (p.tag === "best") return '<span class="badge-tag badge-best">Best seller</span>';
    return "";
}

/* Nhãn góc trái: % giảm giá */
function discountHtml(p) {
    var d = discountPercent(p);
    return d > 0 ? '<span class="badge-discount">-' + d + '%</span>' : "";
}

/* Thanh trạng thái kho dùng Bootstrap 3 Progress
   - Còn lại <= 20%: thanh đỏ, chữ "Sắp bán hết" kèm biểu tượng lửa
   - Ngược lại: thanh cam, chữ "Đã bán X"                                   */
function stockHtml(p) {
    var percent = Math.round(p.sold / p.stock * 100);
    var remain = p.stock - p.sold;
    var almostOut = remain / p.stock <= 0.2;
    var cls = almostOut ? "progress-bar-danger" : "progress-bar-warning";
    var label = almostOut
        ? '<span class="glyphicon glyphicon-fire"></span> Sắp bán hết'
        : "Đã bán " + p.sold;
    // Nếu đã bán quá ít, vẫn cho thanh tối thiểu 12% để thấy được chữ
    var width = Math.max(percent, 12);
    return '' +
        '<div class="stock">' +
        '  <div class="progress stock-progress" title="Còn ' + remain + ' sản phẩm">' +
        '    <div class="progress-bar ' + cls + (almostOut ? ' progress-bar-striped active' : '') + '" role="progressbar"' +
        '         aria-valuenow="' + percent + '" aria-valuemin="0" aria-valuemax="100" style="width:' + width + '%"></div>' +
        '    <span class="stock-label">' + label + '</span>' +
        '  </div>' +
        (p.saleEndsIn > 0 ? '<span class="countdown" data-seconds="' + p.saleEndsIn + '"></span>' : '') +
        '</div>';
}

/* Ô đánh giá sao – dùng thư viện bootstrap-star-rating (thay cho glyphicon-star) */
function ratingHtml(value, extraClass) {
    return '<input type="text" class="rating-display ' + (extraClass || '') +
        '" value="' + value + '" data-display-only="true" data-size="xs" data-show-caption="false">';
}

/* Đồng hồ đếm ngược flash sale: "0 ngày 02:36:10" */
function pad(n) { return (n < 10 ? "0" : "") + n; }
function renderCountdowns() {
    $(".countdown").each(function () {
        var s = parseInt($(this).attr("data-seconds"), 10);
        if (s <= 0) { $(this).text("Đã kết thúc"); return; }
        var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600),
            m = Math.floor(s % 3600 / 60), sec = s % 60;
        $(this).text(d + " ngày " + pad(h) + ":" + pad(m) + ":" + pad(sec));
    });
}
function startCountdowns() {
    renderCountdowns();
    setInterval(function () {
        $(".countdown").each(function () {
            var s = parseInt($(this).attr("data-seconds"), 10);
            if (s > 0) $(this).attr("data-seconds", s - 1);
        });
        renderCountdowns();
    }, 1000);
}

/* Cấu hình chung cho star-rating (Việt hoá chú thích) */
var RATING_VI = {
    theme: "krajee-svg",
    step: 0.5,
    starCaptions: {
        0.5: "Rất tệ", 1: "Rất tệ", 1.5: "Tệ", 2: "Tệ", 2.5: "Tạm được",
        3: "Tạm được", 3.5: "Tốt", 4: "Tốt", 4.5: "Rất tốt", 5: "Tuyệt vời"
    },
    starTitles: { 1: "1 sao", 2: "2 sao", 3: "3 sao", 4: "4 sao", 5: "5 sao" },
    clearCaption: "Chưa đánh giá",
    clearButtonTitle: "Xoá"
};
