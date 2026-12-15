/* =====================================================================
   BÀI 2 – jQuery trên trang LMS (Moodle) của môn học
   ---------------------------------------------------------------------
   Cách chạy trên LMS thật:
     1. Đăng nhập LMS, mở trang chính của môn học (course/view.php?id=...)
     2. Bấm F12 → tab Console
     3. Dán toàn bộ file này → Enter. Kết quả in ra Console.
   Có thể gọi lại từng yêu cầu:  LMS.baiNopThu(5)   |   LMS.danhSachChuDe()
   ===================================================================== */
(function () {

    /* Moodle nạp jQuery bằng RequireJS (AMD). Nếu trang không có biến
       jQuery toàn cục thì lấy qua require(['jquery']) rồi mới chạy.      */
    function withJQuery(cb) {
        if (window.jQuery) return cb(window.jQuery);
        if (typeof window.require === "function") return window.require(["jquery"], cb);
        console.error("Trang này không có jQuery – hãy chạy trên trang khoá học của LMS.");
    }

    withJQuery(function ($) {

        /* ---------- Hàm phụ ---------- */

        // Tên hoạt động: bỏ phần chữ ẩn ".accesshide" (Moodle thêm chữ "Bài tập"/"Assignment" ẩn cho trình đọc màn hình)
        function layTen($instancename) {
            return $.trim($instancename.clone().find(".accesshide").remove().end().text());
        }

        // Tên chủ đề (section)
        function layTenChuDe($section) {
            var $name = $section.find(".sectionname").first();
            var ten = $.trim($name.text());
            return ten || $section.attr("aria-label") || $section.attr("data-sectionname") || "(Chủ đề không tên)";
        }

        // Các nhãn hạn nộp Moodle có thể dùng (tiếng Việt / tiếng Anh)
        var NHAN_HAN = /(Due|Đến hạn|Hạn chót|Hạn nộp|Ngày hết hạn|Thời hạn)\s*:?/i;

        // Tìm dòng "Đến hạn: ..." trong 1 khối HTML (trang khoá học hoặc trang bài tập)
        function timHanNop($root) {
            var han = null;
            // Moodle 3.11+/4.x: <div data-region="activity-dates"><div><strong>Đến hạn:</strong> Thứ Hai, ...</div></div>
            $root.find('[data-region="activity-dates"] div, .activity-dates div').each(function () {
                var $strong = $(this).children("strong");
                if ($strong.length && NHAN_HAN.test($strong.text())) {
                    han = $.trim($(this).text().replace($strong.text(), ""));
                    return false; // dừng each
                }
            });
            if (han) return han;
            // Moodle 3.x: bảng trạng thái bài nộp – dòng "Hạn chót" / "Due date"
            $root.find(".submissionstatustable tr, table.generaltable tr").each(function () {
                var th = $.trim($(this).find("th, td.cell.c0").first().text());
                if (NHAN_HAN.test(th) || /due date/i.test(th)) {
                    han = $.trim($(this).find("td").last().text());
                    return false;
                }
            });
            return han;
        }

        // Đổi "Thứ Hai, 9 tháng 12 2024, 11:59 PM" / "Monday, 9 December 2024, 11:59 PM" → "09/12/2024 23:59"
        var THANG_EN = { january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7,
            august: 8, september: 9, october: 10, november: 11, december: 12 };
        var THANG_VI = { "một": 1, "giêng": 1, "hai": 2, "ba": 3, "tư": 4, "bốn": 4, "năm": 5, "sáu": 6, "bảy": 7,
            "tám": 8, "chín": 9, "mười": 10, "mười một": 11, "mười hai": 12, "chạp": 12 };
        function dinhDangNgay(raw) {
            if (!raw) return null;
            var m = raw.match(/(\d{1,2})\s+tháng\s+(\d{1,2}),?\s+(\d{4})/i) ||                 // 9 tháng 12 2026
                    raw.match(/(\d{1,2})\s+tháng\s+([a-zà-ỹ]+(?:\s[a-zà-ỹ]+)?),?\s+(\d{4})/i) ||  // 9 tháng mười hai 2026
                    raw.match(/(\d{1,2})\s+([A-Za-z]+),?\s+(\d{4})/) ||                        // 9 December 2026
                    raw.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);                                   // 09/12/2026
            if (!m) return raw;
            var ngay = +m[1], nam = m[3], key = m[2].toLowerCase();
            var thang = !isNaN(+m[2]) ? +m[2] : (THANG_VI[key] || THANG_EN[key]);
            if (!thang) return raw;
            var gio = raw.match(/(\d{1,2}):(\d{2})\s*(AM|PM|SA|CH)?/i), hh = "", mm = "";
            if (gio) {
                hh = +gio[1]; mm = gio[2];
                var ampm = (gio[3] || "").toUpperCase();
                if ((ampm === "PM" || ampm === "CH") && hh < 12) hh += 12;
                if ((ampm === "AM" || ampm === "SA") && hh === 12) hh = 0;
            }
            function p2(n) { return (n < 10 ? "0" : "") + n; }
            return p2(ngay) + "/" + p2(thang) + "/" + nam + (gio ? " " + p2(hh) + ":" + mm : "");
        }

        /* =============================================================
           YÊU CẦU 1 – In ra bài nộp thứ 5 trên trang LMS
           (dựa đúng vòng lặp mẫu của thầy, thêm biến đếm)
           ============================================================= */
        function baiNopThu(n) {
            n = n || 5;
            var dem = 0, ketQua = null;

            $(".modtype_assign").each(function (index, value) {
                $(value).find(".instancename").each(function (index_Instancename, value_Instancename) {
                    dem++;
                    if (dem === n) {
                        ketQua = {
                            stt: dem,
                            ten: layTen($(value_Instancename)),
                            link: $(value).find("a.aalink, .activityname a, .activityinstance a").first().attr("href")
                        };
                        return false; // đã tìm thấy → thoát vòng lặp trong
                    }
                });
                if (ketQua) return false;    // thoát vòng lặp ngoài
            });

            if (ketQua) {
                console.log("%cBài nộp thứ " + n + ": " + ketQua.ten, "color:#c0392b;font-weight:bold;font-size:14px");
                console.log("Link:", ketQua.link);
            } else {
                console.log("Môn học chỉ có " + dem + " bài nộp – không có bài thứ " + n + ".");
            }

            // Cách viết ngắn gọn tương đương: dùng .eq(n - 1) (chỉ số bắt đầu từ 0)
            // console.log(layTen($(".modtype_assign .instancename").eq(n - 1)));
            return ketQua;
        }

        /* =============================================================
           YÊU CẦU 2 – Tất cả chủ đề + có bài tập hay không + deadline
           ============================================================= */
        function danhSachChuDe() {
            var $sections = $("li.section.main, li.course-section").filter("[id^='section-']");
            if ($sections.length === 0) $sections = $("li.section.main, li.course-section");

            var ketQua = [];        // [{chuDe, baiTap:[{ten, deadline, link}]}]
            var canTai = [];        // các bài chưa thấy deadline trên trang khoá học → tải trang bài tập

            $sections.each(function () {
                var $sec = $(this);
                var chuDe = { chuDe: layTenChuDe($sec), baiTap: [] };

                $sec.find(".modtype_assign").each(function (index, value) {
                    var $a = $(value).find("a.aalink, .activityname a, .activityinstance a").first();
                    var bt = {
                        ten: layTen($(value).find(".instancename").first()),
                        link: $a.attr("href"),
                        deadline: timHanNop($(value))   // Moodle 4.x hiện ngày ngay trên trang khoá học
                    };
                    if (!bt.deadline && bt.link) canTai.push(bt);
                    chuDe.baiTap.push(bt);
                });
                ketQua.push(chuDe);
            });

            // Tải trang của từng bài tập (cùng tên miền nên dùng được cookie đăng nhập)
            var yeuCau = $.map(canTai, function (bt) {
                return $.get(bt.link).then(function (html) {
                    bt.deadline = timHanNop($("<div>").append($.parseHTML(html)));
                }, function () {
                    bt.deadline = null;
                    bt.loi = "không tải được trang bài tập";
                });
            });

            var xong = $.Deferred();
            $.when.apply($, yeuCau).always(function () {
                inKetQua(ketQua);
                xong.resolve(ketQua);
            });
            return xong.promise();
        }

        function inKetQua(ketQua) {
            var bang = [], soCoBT = 0;
            console.log("%cDANH SÁCH CHỦ ĐỀ CỦA MÔN HỌC (" + ketQua.length + " chủ đề)",
                "color:#1565c0;font-weight:bold;font-size:14px");

            $.each(ketQua, function (i, cd) {
                if (cd.baiTap.length === 0) {
                    console.log((i + 1) + ". " + cd.chuDe + " → không có bài tập");
                    bang.push({ "Chủ đề": cd.chuDe, "Bài tập": "(không có)", "Deadline": "" });
                    return;
                }
                soCoBT++;
                console.log((i + 1) + ". " + cd.chuDe + " → có " + cd.baiTap.length + " bài tập");
                $.each(cd.baiTap, function (j, bt) {
                    var dl = bt.deadline ? dinhDangNgay(bt.deadline) : (bt.loi || "không đặt hạn nộp");
                    console.log("     • " + bt.ten + " — Deadline: " + dl);
                    bang.push({ "Chủ đề": cd.chuDe, "Bài tập": bt.ten, "Deadline": dl });
                });
            });
            console.log("Tổng: " + soCoBT + "/" + ketQua.length + " chủ đề có bài tập.");
            if (console.table) console.table(bang);
        }

        window.LMS = { baiNopThu: baiNopThu, danhSachChuDe: danhSachChuDe, dinhDangNgay: dinhDangNgay };

        /* Khi dán vào Console của LMS thật thì chạy luôn cả 2 yêu cầu.
           (Trang demo lms-demo.html đặt LMS_DEMO = true để chạy bằng nút bấm.) */
        if (!window.LMS_DEMO) {
            baiNopThu(5);
            danhSachChuDe();
        }
    });
})();
