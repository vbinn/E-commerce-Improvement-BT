/* =========================================================
   GIỎ HÀNG – lưu trong localStorage (nếu trình duyệt cho phép)
   ========================================================= */
var Cart = (function () {
    var KEY = "moc_cart";
    var memory = [];   // dự phòng khi localStorage bị chặn

    function load() {
        try {
            var raw = window.localStorage.getItem(KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return memory;
        }
    }

    function save(items) {
        memory = items;
        try { window.localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* bỏ qua */ }
        updateBadge();
    }

    function add(id, qty) {
        qty = qty || 1;
        var items = load(), found = false;
        $.each(items, function (i, it) {
            if (it.id === id) { it.qty += qty; found = true; }
        });
        if (!found) items.push({ id: id, qty: qty });
        save(items);
    }

    function setQty(id, qty) {
        var items = $.grep(load(), function (it) {
            if (it.id === id) it.qty = qty;
            return it.qty > 0;
        });
        save(items);
    }

    function remove(id) { setQty(id, 0); }
    function clear() { save([]); }

    function count() {
        var n = 0;
        $.each(load(), function (i, it) { n += it.qty; });
        return n;
    }

    function total() {
        var t = 0;
        $.each(load(), function (i, it) {
            var p = findProduct(it.id);
            if (p) t += p.price * it.qty;
        });
        return t;
    }

    function updateBadge() {
        $(".cart-count").text(count());
    }

    /* Vẽ bảng giỏ hàng trong modal */
    function render() {
        var items = load();
        var $body = $("#cartBody").empty();
        if (items.length === 0) {
            $body.append('<tr><td colspan="5" class="text-center text-muted">Giỏ hàng đang trống</td></tr>');
        }
        $.each(items, function (i, it) {
            var p = findProduct(it.id);
            if (!p) return;
            $body.append(
                '<tr data-id="' + p.id + '">' +
                '<td><img src="images/' + p.id + '.png" width="48" alt=""> ' + p.name + '</td>' +
                '<td class="text-right">' + formatVND(p.price) + '</td>' +
                '<td class="text-center" style="white-space:nowrap">' +
                '  <button class="btn btn-default btn-xs js-qty" data-delta="-1">−</button>' +
                '  <span class="qty">' + it.qty + '</span>' +
                '  <button class="btn btn-default btn-xs js-qty" data-delta="1">+</button></td>' +
                '<td class="text-right">' + formatVND(p.price * it.qty) + '</td>' +
                '<td><button class="btn btn-link btn-xs text-danger js-remove" title="Xoá">' +
                '<span class="glyphicon glyphicon-trash"></span></button></td>' +
                '</tr>');
        });
        $("#cartTotal").text(formatVND(total()));
        $("#btnCheckout").prop("disabled", items.length === 0);
    }

    /* Gắn sự kiện cho modal giỏ hàng (dùng chung ở mọi trang) */
    function bind() {
        updateBadge();
        $("#cartModal").on("show.bs.modal", function () {
            $("#checkoutForm").hide();
            $("#cartTableWrap").show();
            render();
        });
        $("#cartBody").on("click", ".js-qty", function () {
            var id = $(this).closest("tr").data("id");
            var cur = 0;
            $.each(load(), function (i, it) { if (it.id === id) cur = it.qty; });
            setQty(id, cur + parseInt($(this).data("delta"), 10));
            render();
        });
        $("#cartBody").on("click", ".js-remove", function () {
            remove($(this).closest("tr").data("id"));
            render();
        });
        $("#btnCheckout").on("click", function () {
            $("#cartTableWrap").slideUp(200);
            $("#checkoutForm").slideDown(200);
        });
        $("#checkoutForm").on("submit", function (e) {
            e.preventDefault();
            var name = $.trim($("#cName").val());
            clear();
            $("#cartModal").modal("hide");
            toast("Cảm ơn " + (name || "bạn") + "! Đơn hàng đã được ghi nhận, Mộc sẽ gọi xác nhận trong 15 phút.");
            this.reset();
        });
    }

    return { add: add, setQty: setQty, remove: remove, count: count, total: total, bind: bind, render: render };
})();

/* Thông báo nhỏ góc dưới màn hình */
function toast(msg) {
    $(".toast-msg").stop(true).remove();   // chỉ giữ 1 thông báo
    var $t = $('<div class="toast-msg"><span class="glyphicon glyphicon-ok-circle"></span> ' + msg + '</div>');
    $("body").append($t);
    $t.hide().fadeIn(200).delay(2600).fadeOut(400, function () { $t.remove(); });
}
