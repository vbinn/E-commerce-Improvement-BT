# Bài thực hành Advance Front-end
**Môn:** Phát triển ứng dụng Web/TMĐT – GV: TS. Nguyễn Mạnh Tuấn
**Sinh viên:** ………………………… **MSSV:** ………………… **Lớp:** …………

---

## Cấu trúc bài nộp

```
BaiThucHanh_AdvanceFrontend/
├── vendor/                 # thư viện đã tải sẵn (chạy không cần mạng)
│   ├── jquery/             #   jQuery 3.7.1
│   ├── bootstrap/          #   Bootstrap 3.4.1
│   ├── xzoom/              #   xZoom 1.0.15
│   └── star-rating/        #   bootstrap-star-rating 4.1.2 (kartik-v) + theme krajee-svg
├── bai1-ecommerce/         # Bài 1 – trang TMĐT "Mộc Roastery"
│   ├── index.html          #   trang danh sách sản phẩm
│   ├── chi-tiet.html       #   trang chi tiết (xZoom, đánh giá)
│   ├── css/style.css
│   ├── js/data.js          #   dữ liệu sản phẩm + hàm dùng chung (badge, progress, rating)
│   ├── js/cart.js          #   giỏ hàng
│   ├── js/main.js          #   trang chủ
│   ├── js/detail.js        #   trang chi tiết
│   └── images/             #   ảnh sản phẩm (tự vẽ)
├── bai2-jquery/
│   ├── lms-scripts.js      #   ★ code jQuery nộp bài – dán vào Console của LMS
│   ├── lms-demo.html       #   trang LMS mô phỏng để chạy thử
│   └── mock/               #   trang bài tập mô phỏng
├── bai3-flappybird/
│   ├── index.html          #   bản theo yêu cầu (theo hướng dẫn W3Schools)
│   ├── nang-cao.html       #   bản nâng cao – chơi mượt hơn
│   └── images/             #   chim "hạt cà phê", ống tre, nền đồi cà phê (tự vẽ)
└── screenshots/            # ảnh chụp kết quả
```

## Cách chạy
Mở thư mục bằng **VS Code → Live Server** (hoặc `python -m http.server`) rồi vào từng trang.
Bài 1 và Bài 3 mở trực tiếp file `.html` cũng chạy được. Riêng `bai2-jquery/lms-demo.html` cần chạy qua server vì script dùng `$.get` để tải trang bài tập.

---

## Bài 1 – Hoàn thiện trang e-commerce

**Loại hình kinh doanh chọn:** cửa hàng cà phê rang xay đặc sản **Mộc Roastery** (cà phê hạt Arabica/Robusta, phin giấy, cold brew, cacao). Toàn bộ tên, giá, mô tả, ảnh được thay theo ngành hàng này.

| Yêu cầu | Cách làm | Vị trí |
|---|---|---|
| Chức năng cơ bản của trang TMĐT | Danh sách sản phẩm render bằng jQuery từ mảng dữ liệu, lọc theo danh mục, tìm kiếm, trang chi tiết theo `?id=`, giỏ hàng (thêm, tăng/giảm, xoá, tổng tiền, form đặt hàng), lưu giỏ bằng `localStorage`, responsive bằng lưới Bootstrap `col-xs-6 col-sm-4 col-md-3` | `index.html`, `chi-tiet.html`, `js/*.js` |
| **xZoom** – hiển thị, chọn và zoom ảnh | Ảnh chính `img.xzoom` (ảnh 500px + `xoriginal` 1000–1200px), dãy thumbnail `img.xzoom-gallery` để chọn ảnh. Desktop zoom ra khung bên phải kèm lens, màn hình nhỏ chuyển sang zoom ngay trong ảnh (`position: "inside"`) | `chi-tiet.html`, `js/detail.js` (phần 2) |
| **Bootstrap Progress** – trạng thái kho | Hàm `stockHtml()` tính % đã bán: còn ≤ 20% hàng → thanh đỏ sọc chạy `progress-bar-danger progress-bar-striped active` + chữ “🔥 Sắp bán hết”; còn lại → thanh cam “Đã bán X”. Bên cạnh có đồng hồ đếm ngược flash sale “0 ngày 02:36:10” | `js/data.js` → `stockHtml()`, `startCountdowns()` |
| % giảm giá góc **trên trái**, New/Best seller góc **phải** | `.badge-discount` (thẻ đỏ có khía bằng `clip-path`) tính tự động từ giá cũ/giá mới; `.badge-tag` New (đỏ) / Best seller (vàng). Sản phẩm không giảm giá thì không hiện nhãn % | `js/data.js` → `discountHtml()`, `tagHtml()`; `css/style.css` |
| **bootstrap-star-rating** thay toàn bộ `glyphicon-star` | Không còn icon glyphicon-star nào; mọi chỗ hiện sao dùng `<input>` + `.rating()` (theme krajee-svg, Việt hoá chú thích): thẻ sản phẩm, điểm trung bình, từng bình luận (chế độ chỉ xem, hỗ trợ nửa sao), và form đánh giá cho phép người dùng chọn sao | `js/data.js` → `ratingHtml()`, `RATING_VI`; `js/detail.js` (phần 3) |

---

## Bài 2 – jQuery trên LMS

File nộp: **`bai2-jquery/lms-scripts.js`**.
Chạy trên LMS thật: đăng nhập → mở trang môn học → F12 → Console → dán toàn bộ file → Enter. Có thể gọi lại `LMS.baiNopThu(5)` hoặc `LMS.danhSachChuDe()`.

**Yêu cầu 1 – In bài nộp thứ 5:** giữ nguyên 2 vòng `each` của đề, thêm biến đếm `dem`; khi `dem === 5` thì in tên bài (đã bỏ chữ ẩn `.accesshide` mà Moodle chèn vào `.instancename`) và link, sau đó `return false` để thoát vòng lặp. Cách viết ngắn tương đương: `$(".modtype_assign .instancename").eq(4)`.

**Yêu cầu 2 – Chủ đề, có bài tập không, deadline ngày mấy:**
1. Duyệt từng chủ đề `li.section.main` / `li.course-section`, lấy tên ở `.sectionname`.
2. Trong mỗi chủ đề tìm `.modtype_assign`; không có → in “không có bài tập” (vd. *Tài liệu tham khảo*).
3. Deadline lấy từ khối `[data-region="activity-dates"]` (dòng có nhãn *Đến hạn / Due*) ngay trên trang khoá học (Moodle 4.x).
4. Nếu trang khoá học không hiện ngày, script tự `$.get()` trang của bài tập đó (cùng tên miền nên dùng được phiên đăng nhập) và đọc lại khối ngày hoặc bảng `submissionstatustable`.
5. Chuẩn hoá ngày về dạng `dd/mm/yyyy hh:mm` rồi in danh sách + `console.table`.

Kết quả chạy trên trang mô phỏng (`lms-demo.html`, bấm 2 nút bên phải):
```
Bài nộp thứ 5: Bài tập 5 – Thao tác DOM bằng jQuery
DANH SÁCH CHỦ ĐỀ CỦA MÔN HỌC (8 chủ đề)
1. Chung → không có bài tập
2. Chủ đề 1: Tổng quan về Thương mại điện tử → có 1 bài tập
     • Bài tập 1 – Phân tích mô hình kinh doanh TMĐT — Deadline: 14/09/2026 23:59
3. Chủ đề 2: HTML5 & CSS3 → có 2 bài tập
     • Bài tập 2 – Trang giới thiệu bản thân — Deadline: 27/09/2026 23:59
     • Bài tập 3 – Bố cục Flexbox & Grid — Deadline: 04/10/2026 23:59
...
7. Tài liệu tham khảo → không có bài tập
8. Đồ án cuối kỳ → có 1 bài tập
     • Nộp báo cáo đồ án nhóm — Deadline: không đặt hạn nộp
```
> Ghi chú: Moodle nạp jQuery qua RequireJS, nên đầu script có hàm `withJQuery()` – nếu trang không có biến `jQuery` toàn cục thì lấy bằng `require(['jquery'])`.

---

## Bài 3 – Flappy Bird

### Bản theo yêu cầu – `bai3-flappybird/index.html`
Giữ cấu trúc code của hướng dẫn W3Schools (`component`, `myGameArea`, `gravity`, `everyinterval`, `crashWith`) và sửa:

| Yêu cầu | Cách làm |
|---|---|
| Ảnh ống khói & Bird theo cá nhân | Chim là **hạt cà phê biết bay** (2 khung hình cánh lên/xuống), ống khói thay bằng **ống tre** (thân lặp hoa văn bằng `createPattern` + đầu ống), nền đồi cà phê – đều tự vẽ |
| Level hiển thị góc trên trái | `myLevel` là component text đặt ở (10, 32) |
| 5 điểm → Lv2, 20 → Lv3, 40 → Lv4, 50 → thắng | Điểm = số cặp ống đã bay qua. Hàm `checkLevel()` đổi level; đạt 50 điểm gọi `endGame("CHIẾN THẮNG!")` dừng game |
| Interval 40 / 30 / 25 / 20 | `LEVEL_INTERVAL = {1:40, 2:30, 3:25, 4:20}`; lên level thì `clearInterval` rồi `setInterval(updateGameArea, interval mới)` |
| Thay mousedown bằng keydown ↓ | Bỏ nút ACCELERATE; `keydown` phím `ArrowDown` → `accelerate(-0.2)`, `keyup` → `accelerate(0.05)`, có `preventDefault()` để trang không cuộn |

### Bản nâng cao – `bai3-flappybird/nang-cao.html`
**Sửa cho chơi mượt hơn:**
- Dùng `requestAnimationFrame` + delta time thay `setInterval` → vẽ theo tần số màn hình, không giật. Interval từng level vẫn giữ đúng ý nghĩa: mỗi khung hình chạy `dt / interval` bước logic, nên level càng cao game càng nhanh. Bước được chia nhỏ ≤ 1 để va chạm chính xác khi máy chậm.
- Vỗ cánh kiểu Flappy Bird thật: mỗi lần nhấn ↓ chim bật lên một đoạn cố định, giới hạn tốc độ rơi; giữ phím không bị vỗ liên tục.
- Hitbox tròn nhỏ hơn hình chim, chạm trần không chết, chỉ chết khi chạm ống/mặt đất.
- Ống sinh theo khoảng cách; khe đủ rộng (thu hẹp dần theo level) và vị trí khe không chênh quá 75px so với ống trước nên luôn có đường bay. Đã thử bằng bot tự lái: qua đủ 50 ống, không có ống nào không bay qua được.
- Màn hình bắt đầu, tạm dừng (P, tự dừng khi chuyển tab), chơi lại bằng Enter, kỷ lục lưu `localStorage`, banner lên level, điểm “+1”, pháo giấy khi thắng, âm thanh Web Audio (M tắt tiếng), nền cuộn parallax, canvas nét trên màn hình Retina, chơi được trên điện thoại bằng cách chạm, có chế độ dễ.

**Đề xuất cải tiến thêm:** bảng xếp hạng online cho cả lớp (Firebase/Supabase); vật phẩm (hạt cà phê vàng +3 điểm, khiên, làm chậm thời gian); ống di chuyển lên xuống ở level cao, gió, ngày/đêm; chọn skin nhân vật; chế độ 2 người; đóng gói PWA để cài lên điện thoại chơi offline.

---

## Ghi chú
- Thư viện được đặt sẵn trong `vendor/` nên chạy được cả khi không có Internet.
