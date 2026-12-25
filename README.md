# CSE122 — Bài tập Lập trình Web (2551261024)

Repository lưu các bài tập thực hành của môn **CSE122 — Lập trình ứng dụng Web**,
mỗi bài nằm trong một thư mục riêng đánh số `ex01`, `ex02`, ... theo thứ tự bài tập
trong giáo trình. Bài có phần tương tác gồm bộ ba `index.html`, `css/style.css`,
`js/script.js`; bài thuần bố cục chỉ có `index.html` và `css/style.css` theo đúng
cấu trúc bắt buộc trong đề.

## Mô tả (Description)

Repository gồm 30 bài tập lập trình web của môn **CSE122**, chia thành bốn nhóm:

- **Bài bố cục thuần (ex01 - ex11, ex18, ex19, ex21):** dựng trang bằng HTML ngữ nghĩa và CSS
  Grid / Flexbox, không có JavaScript.
- **Bài tương tác (ex12 - ex17, ex22, ex25, ex26, ex27, ex29, ex30):** có JavaScript xử lý lịch tờ, đồng hồ,
  máy tính,
  danh sách, kiểm tra biểu mẫu, chuyển chủ đề Sáng / Tối, in kết quả đăng ký câu lạc bộ, đổ nội dung
  vào hộp thoại theo từng địa danh, khép drawer sau khi bấm neo, đổi trang bảng và nối dòng mới vào danh
  sách qua hộp thoại.
- **Bài hiệu ứng và biểu mẫu trình bày (ex20, ex23, ex24):** kỹ thuật CSS filter/SVG, thư viện
  ảnh hover-zoom và bảng giá ba gói.
- **Bài dựng bằng framework (ex25, ex26, ex27, ex28, ex29, ex30):** Bootstrap 6.0.0-alpha.2 nạp qua CDN — trang du lịch có
  navbar giãn bằng drawer, lưới 12 cột, card đồng chiều cao; biểu mẫu đăng ký dựng bằng tiện ích,
  không viết dòng layout nào; trang sản phẩm du lịch ghép lưới card với hộp thoại `<dialog>` và
  accordion `<details>`; trang trình chiếu ảnh ghép carousel `scroll-snap` với Nav Pills chuyển tab,
  chạy hoàn toàn bằng thuộc tính `data-bs-*` nên không có tệp `js/script.js`; trang bảng kết quả học
  tập dựng bảng — huy hiệu — phân trang bằng tiện ích và tách logic phân trang vào `js/script.js` nạp
  `defer`; trang bảng điều khiển ghép sidebar `bg-inverse` với lưới `md:col-3`, `progress` và
  `list-group-flush`, kèm bốn neo trong trang cho menu và một `<dialog>`; logic thêm dòng cũng nằm
  trong `js/script.js` nạp `defer`.

Mỗi bài là một thư mục độc lập, mở `index.html` là chạy được ngay, không cần build. Ngoài Bài 25,
Bài 26, Bài 27, Bài 28, Bài 29 và Bài 30 nạp Bootstrap 6 qua CDN theo yêu cầu của đề, 23 bài còn lại tự chứa hoàn toàn bằng HTML
và CSS thuần. Các mục "Cài đặt", "Cách chạy" và "Tác giả / Liên hệ" bên dưới mô tả cách sử dụng toàn bộ
repo.

## Cấu trúc thư mục

```text
cse122-2551261024/
├── package.json         # Metadata + script `npm run serve` chạy máy chủ tĩnh
├── screenshots/         # Ảnh chụp giao diện thực tế của từng bài (ex01 - ex30)
├── ex01/ ... ex12/      # Các bài đã nộp trước đó (ex12 vừa bổ sung nền images/nen.gif)
├── ex13/                # Bài 13 — Đồng hồ số điện tử thời gian thực (setInterval)
│   ├── index.html       # Khung đen 8 ảnh: 6 ảnh chữ số + 2 ảnh dấu hai chấm
│   ├── css/style.css    # Nền đen #000000, animation nhấp nháy, thẻ lời chào
│   ├── js/script.js     # Math.floor(n / 10), n % 10 và setInterval 1000 ms
│   └── images/          # 00.gif - 09.gif, haicham.gif — chữ số LED tự sinh
├── ex14/                # Bài 14 — Trang chuyên đề "6 Kỳ quan Thiên nhiên Việt Nam"
│   ├── index.html       # Trang chính, nạp CSS bằng <link rel="stylesheet">
│   ├── css/style.css    # Biến màu, lưới 3 cột, responsive, dark mode
│   ├── js/script.js     # Mảng dữ liệu WONDER_DATA + hàm kết xuất lưới
│   └── images/          # 1-vinh-ha-long.jpg … 6-phong-nha.jpg (dùng lại ảnh bài 11)
├── ex15/                # Bài 15 — Ứng dụng Máy tính bỏ túi (Calculator)
│   ├── index.html       # Màn hình 2 dòng và bàn phím 20 nút (4 cột × 5 hàng)
│   ├── css/style.css    # Lưới 4 cột, bảng màu, trạng thái focus/hover
│   └── js/script.js     # Bộ tính biểu thức, xử lý chuột và bàn phím vật lý
├── ex16/                # Bài 16 — Ứng dụng Quản lý danh sách việc cần làm
│   ├── index.html       # <main>, form novalidate, ô nhập, <ul>, <footer> đếm việc
│   ├── css/style.css    # Khung 600px, tông tím #6d28d9, ô kiểm vuông bo góc tự vẽ
│   └── js/script.js     # Mảng công việc + localStorage + giữ tiêu điểm bàn phím
├── ex17/                # Bài 17 — Kiểm tra dữ liệu biểu mẫu (Form Validation)
│   ├── index.html       # <main> bọc form 4 trường required, mỗi ô kèm dòng thông báo
│   ├── css/style.css    # Trạng thái .valid / .invalid, nền kem #fff7ed, nút #c2410c
│   └── js/script.js     # Bảng quy tắc `rules`, validate lúc gõ, lúc rời ô và lúc gửi
├── ex18/                # Bài 18 — Bài viết "Bông điên điển" 2 cột
│   ├── index.html       # Tiêu đề 2 dòng, 2 đoạn văn, aside "Hương vị miền Nam"
│   ├── css/style.css    # Lưới 2fr/1fr, drop cap, danh sách columns: 2
│   └── images/          # diendien.jpg — ảnh bông điên điển trên sông
├── ex19/                # Bài 19 — Trang địa danh "Mũi Né"
│   ├── index.html       # Cột trái 300px là ảnh, cột phải là tiêu đề + nội dung
│   ├── css/style.css    # Lưới 300px/1fr, tiêu đề #c9a227 có text-shadow
│   └── images/          # muine.jpg — ảnh đồi cát Mũi Né lúc hoàng hôn
├── ex20/                # Bài 20 — Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter
│   ├── index.html       # 13 radio ẩn + nhãn nút bấm, khung ảnh và <filter id="sao">
│   ├── css/style.css    # filter/transform cho 13 hiệu ứng, background-clip: text
│   └── images/          # hoahong.gif — dùng lại Rose.gif của bài 05, đổi tên theo đề
├── ex21/                # Bài 21 — Cổng thông tin 4 vùng với CSS Grid Areas
│   ├── index.html       # banner / menu / main / qc, liên kết menu có đích thật
│   ├── css/style.css    # grid-template-areas, menu gradient, @media gộp 1 cột
│   └── images/          # logo.gif, nen_banner.jpg, qcao1.gif, qcao2.gif tự tạo
├── ex22/                # Bài 22 — Chuyển đổi giao diện Sáng / Tối (CSS Variables & JS)
│   ├── index.html       # .thanh-dau chứa tiêu đề và .cong-tat 64x32, ba thẻ .the
│   ├── css/style.css    # Bảng màu :root / body.toi, transition 0.35s
│   └── js/script.js     # toggleTheme() thêm/xóa .toi trên <body>
├── ex23/                # Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom
│   ├── index.html       # Lưới .luoi-anh 6 figure .anh, mỗi ảnh có .lop-phu
│   ├── css/style.css    # overflow: hidden, scale(1.12) khi hover, gradient overlay
│   └── images/          # 6 ảnh kỳ quan dùng lại đúng tên tệp của bài 11
├── ex24/                # Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)
│   ├── index.html       # Ba thẻ .goi, gói giữa mang thêm class .hot
│   └── css/style.css    # repeat(3, 1fr), translateY(-10px), nút thẳng hàng đáy
├── ex25/                # Bài 25 — Trang du lịch với Navbar & Grid (Bootstrap 6)
│   ├── index.html       # navbar lg:navbar-expand + drawer, hero, row g-7, ba card h-100, neo #gioi-thieu/#diem-den/#lien-he
│   ├── css/style.css    # font thân rộng, .card-img-top 180px, focus-visible, biến màu trong :root, dark mode
│   └── images/          # 1-vinh-ha-long.jpg, 3-thac-ban-gioc.jpg, 4-fansipan.jpg
├── ex26/                # Bài 26 — Form đăng ký CLB Lập trình Web (Bootstrap 6)
│   ├── index.html       # card header xanh lá, row g-5 + md:col-6, form#frmClb + ô #maSv, alert aria-live
│   ├── css/style.css    # .club-card 720px, font thân rộng, focus-visible, biến màu trong :root, dark mode
│   └── js/script.js     # checkValidity + reportValidity, in kết quả vào hộp .alert (đặt cuối body)
├── ex27/                # Bài 27 — Trang sản phẩm du lịch: Card, Dialog & Accordion (Bootstrap 6)
│   ├── index.html       # row g-7 + sm:col-6 lg:col-4, ba card h-100, dialog, details name="ac"
│   ├── css/style.css    # .card-img-top 175px, font thân rộng, focus-visible, dark mode
│   ├── js/script.js     # nghe show.bs.dialog, kiểm tra relatedTarget null rồi đổ nội dung (defer)
│   └── images/          # 2-son-doong.jpg, 5-mekong.jpg, 6-phong-nha.jpg
├── ex28/                # Bài 28 — Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)
│   ├── index.html       # carousel scroll-snap + overlay-controls, nav-pills và tab-content
│   ├── css/style.css    # .container 900px, ảnh carousel 360px, focus-visible, dark mode
│   └── images/          # 1-vinh-ha-long.jpg, 2-son-doong.jpg, 3-thac-ban-gioc.jpg
├── ex29/                # Bài 29 — Bảng kết quả học tập & Phân trang (Bootstrap 6)
│   ├── index.html       # table-responsive #bang-ket-qua + thead data-bs-theme, badge, pagination neo thật
│   ├── css/style.css    # phông chữ repo, focus-visible, reduced-motion, nền header cho chế độ tối
│   └── js/script.js     # đổi lớp/ARIA trên thanh phân trang, không đổi hash (nạp bằng defer)
└── ex30/                # Bài 30 — Bảng điều khiển quản trị (Bootstrap 6)
    ├── index.html       # aside bg-inverse + nav neo #tong-quan/#sinh-vien/#bai-tap/#bao-cao, row g-5 md:col-3, progress, list-group-flush, dialog #themBaiTap
    ├── css/style.css    # sidebar 230px, progress 6px, khoá nền mục đang chọn, biến màu trong :root, neo cuộn, focus-visible, dark mode
    └── js/script.js     # nối dòng mới vào #bao-cao khi gửi form trong dialog (nạp bằng defer)
```
Quy ước đặt tên: thư mục và tệp dùng **tiếng Anh, chữ thường, nối bằng dấu gạch ngang**.
Tên class CSS giữ đúng selector mà bảng "Phân tích cấu trúc" của từng bài đã quy định
(`.may-tinh`, `.man-hinh`, `.phep-tinh`, `.ket-qua`, ...).

## Bài 01 → Bài 12 — Các bài nền tảng

Mười hai bài đầu luyện bố cục và biểu mẫu. Mỗi bài gồm `index.html` và `css/style.css`;
riêng Bài 12 có thêm `js/script.js` để kiểm tra ngày trước khi in.

| Bài | Nội dung | Kỹ thuật chính |
| --- | --- | --- |
| Bài 01 — Bốn mùa | Khung thơ căn giữa | Flexbox, biến màu trong `:root` |
| Bài 02 — Hành trình Trung Hoa | Banner tour chữ vàng trên nền chuyển sắc | `linear-gradient`, ảnh `float`, `box-shadow` |
| Bài 03 — Vịnh Hạ Long | Bài viết có sapo và chữ cái đầu thả | `::first-letter`, `object-fit`, thẻ `.sapo` |
| Bài 04 — Đà Nẵng | Bài viết kèm ảnh banner rộng | `object-fit`, `::first-letter`, khối phụ trợ |
| Bài 05 — Hoa tươi Nhân Ái | Trang giới thiệu công ty | Grid `220px 1fr`, `list-style-type`, `<footer>` |
| Bài 06 — Các món ngon Hà Nội | Bảng liệt kê món ăn | `<table>`, Grid, kẻ sọc `nth-child(even)` |
| Bài 07 — Double Rich | Thể lệ chương trình khuyến mãi | Grid `372px 1px 1fr`, `box-sizing`, ảnh `float` |
| Bài 08 — Ai? Cái gì? Ở đâu? | Cổng thông tin nhiều chuyên mục | `<header>`/`<nav>`/`<main>`, Grid `210px 1fr` |
| Bài 09 — Hồ sơ cá nhân | CV một trang, cột trái đậm | Grid `280px 1fr`, gradient, tag bo `border-radius` |
| Bài 10 — Liên hệ | Biểu mẫu liên hệ | `input`/`select`/`textarea`, Grid hai cột |
| Bài 11 — Thư viện ảnh Việt Nam | Lưới 6 danh thắng | `<figure>`/`<figcaption>`, Grid `repeat(3, 1fr)` |
| Bài 12 — In lịch tờ | Lịch tờ theo ngày nhập | JavaScript kiểm tra ngày, `background-image` |

Cùng bộ quy ước với các bài sau, toàn bộ `ex01` - `ex12` đã được rà lại một lượt:

- **Thẻ ngữ nghĩa**: nội dung chính đặt trong `<main>`; Bài 05 chuyển dòng bản quyền sang
  `<footer>`, Bài 08 dựng cổng thông tin bằng `<header>`/`<nav>`/`<main>`.
- **`<meta name="description">`**: cả 12 bài đều có mô tả. Tiêu đề mặc định `Document` của
  Bài 03 đã đổi thành `Vịnh Hạ Long - Kỳ quan thiên nhiên thế giới`.
- **Biến CSS**: màu nền, màu chữ, viền và bóng đổ đưa hết vào `:root`. Những màu vừa đảm
  vai trò màu chữ vừa đảm vai trò màu nền (dải tiêu đề, đầu trang) tách thành hai token riêng
  để chế độ tối không làm vỡ tương phản.
- **Chế độ tối**: mỗi bài có `@media (prefers-color-scheme: dark)` ghi đè token; kết quả đã
  kiểm tra bằng ảnh chụp ở chế độ tối để bảo đảm chữ đọc được trên nền tối.
- **Bàn phím**: mỗi bài có `:focus-visible` viền 3px. Bài 10 bỏ `outline: none` trên ô nhập
  và thay bằng vòng tiêu điểm nhìn thấy được.
- **Giảm chuyển động**: mỗi bài có `@media (prefers-reduced-motion: reduce)`.
- **Biểu mẫu**: Bài 10 và Bài 12 đánh dấu ô bắt buộc bằng `required` kèm `aria-required`;
  Bài 12 thêm `novalidate` để thông báo lỗi của JavaScript không bị trình duyệt chặn.
- **Responsive**: Bài 01, Bài 03 và Bài 04 bổ sung breakpoint `700px`/`600px` để khung nội
  dung và ảnh co theo màn hẹp.

Toàn bộ thay đổi trên giữ nguyên giao diện ở chế độ sáng: ảnh chụp 1280×1600 của
`ex01` - `ex12` trùng khớp từng pixel với bản đã nộp.

## Bài 13 — Đồng hồ số điện tử

![Giao diện bài 13](screenshots/ex13.png)

**Mục tiêu.** Hiển thị giờ – phút – giây dạng đồng hồ LED nền đen và đổi câu chào theo thời
điểm trong ngày. Trang dùng 8 thẻ `<img>`: 6 ảnh chữ số `images/00.gif` … `images/09.gif`
và 2 ảnh `images/haicham.gif` làm dấu hai chấm.

**Bố cục.** Khung `.dong-ho` là khối Flexbox nền `#000000`, bo góc 12px, các chữ số cách nhau
qua `gap: var(--khe-chu-so)`. Bên dưới là `.card-loi-chao` chứa `<h1 class="loi-chao" id="loi-chao">`.

```css
:root { --den: #000000; --khe-chu-so: 6px; }

.dong-ho {
  display: flex;
  background-color: var(--den);
  border-radius: 12px;
}
```

**Kỹ thuật.** Mỗi giây `capNhatDongHo()` đọc `new Date()` rồi tách từng cặp chữ số theo đúng
công thức đề bài cho:

```js
hangChuc   = Math.floor(giaTri / 10);  // 22 -> 2
hangDonVi  = giaTri % 10;              // 22 -> 2
```

Lần cập nhật đầu được căn đúng mốc giây kế tiếp bằng `1000 - (Date.now() % 1000)`, sau đó mới
lặp `setInterval(…, 1000)`, nên đồng hồ không bị trôi giây về lâu dài.

**Tương tác.** Trang chạy hoàn toàn tự động, không cần thao tác. Cứ mỗi giây 6 ảnh chữ số đổi
`src`, dấu hai chấm nhấp nháy theo `@keyframes nhap-nhay` chu kỳ 1s, còn câu chào chỉ đổi khi
giờ bước sang một khung mới.

**Chi tiết xử lý.**

- **Ba lời chào** đúng đặc tả, mỗi câu kết thúc bằng dấu chấm than: trước 12h là
  "Chào buổi sáng!", 12h đến trước 18h là "Chào buổi chiều!", còn lại là "Chào buổi tối!".
  Chuỗi viết sẵn trong HTML cũng có dấu `!` nên trang giống kết quả ngay cả trước khi JavaScript chạy.
- **Dự phòng khi thiếu ảnh.** Mỗi `<img>` gắn listener `error`; nếu GIF không tải được, khung
  thêm class `.mat-anh` và CSS chuyển sang hiển thị `<span class="du-phong">` chứa giờ dạng chữ
  `22:48:51` màu đỏ trên nền đen.
- **Responsive.** `@media (max-width: 480px)` giảm bề rộng chữ số xuống 38px và bớt padding của khung.
- **Chế độ tối.** `@media (prefers-color-scheme: dark)` đổi nền trang, giữ nguyên mặt đồng hồ đen.
- **Tiếp cận.** Vùng `role="timer"` cập nhật `aria-label` dạng `Đồng hồ số 22:48:51`; khối
  `:focus-visible` giữ viền tiêu điểm cho các phần tử có thể focus.
- **Giảm hiệu ứng.** `@media (prefers-reduced-motion: reduce)` tắt nhịp nhấp nháy của dấu hai chấm.

## Bài 14 — 6 Kỳ quan Thiên nhiên Việt Nam

![Giao diện bài 14](screenshots/ex14.png)

**Mục tiêu.** Trưng bày sáu kỳ quan — Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan,
Đồng bằng sông Cửu Long, Động Phong Nha — dưới dạng lưới thẻ, nội dung lấy từ dữ liệu thay vì
gõ cứng trong HTML.

**Bố cục.** Header nền `#2E7D32` chữ vàng `#FFEB3B` căn giữa, đoạn dẫn nhập `.intro` in nghiêng
`#1B5E20` có đường kẻ chân, bên dưới là `.wonders__grid`:

```css
.wonders__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--grid-gap);           /* 18px */
}

.wonder-card:hover,
.wonder-card:focus-within {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
}
```

Mỗi thẻ `.wonder-card` viền `1px solid #e6e6e6`, bo góc 8px; ảnh cao 150px dùng
`object-fit: cover` kèm viền chân `3px solid #2E7D32`.

**Kỹ thuật.** Toàn bộ lưới dựng từ mảng `WONDER_DATA` qua `map` và DOM API — không nối chuỗi
`innerHTML`, nên tiêu đề trùng ký tự đặc biệt vẫn an toàn:

```js
const createCard = (wonder) => {
  const card = document.createElement("article");
  const title = document.createElement("h3");
  title.textContent = `${wonder.id}. ${wonder.name}`;
  return card;
};

const renderWonders = () =>
  grid.replaceChildren(...WONDER_DATA.map((wonder) => createCard(wonder)));
```

**Tương tác.** Rê chuột hoặc đưa tiêu điểm bàn phím vào thẻ làm thẻ nâng lên 3px và hiện bóng đổ;
ngoài ra trang không có thao tác nào khác.

**Chi tiết xử lý.**

- **Ảnh dùng lại từ bài 11.** Sáu tệp giữ nguyên tên đánh số `1-vinh-ha-long.jpg` …
  `6-phong-nha.jpg` của bài 11 vì đề bài 14 không liệt kê lại tài nguyên.
- **Responsive.** Hai breakpoint: `≤ 860px` lưới còn 2 cột, `≤ 560px` còn 1 cột.
- **Chế độ tối.** Tiêu đề thẻ chuyển sang `#81c784` trên nền `#1b2a1c` để giữ tương phản.
- **Tiếp cận.** Lưới đặt `aria-label`, mỗi thẻ là `<article>`; khối `:focus-visible` vừa bổ sung
  bảo đảm viền tiêu điểm thấy được trên cả hai chế độ màu.

## Bài 15 — Máy tính bỏ túi

![Giao diện bài 15](screenshots/ex15.png)

**Mục tiêu.** Mô phỏng máy tính bỏ túi: bàn phím đầy đủ chữ số và phép tính, màn hình hai dòng
hiển thị biểu thức đang nhập cùng kết quả, tính toán theo quy tắc ưu tiên.

**Bố cục.** Bàn phím là lưới CSS Grid `repeat(4, 1fr)` gồm **20 nút xếp đúng 4 cột × 5 hàng**:
hàng cuối là `0`, `.`, `%`, `=`. Nhóm phép tính đủ bảy nút `+ − × ÷ % ( )`, tất cả mang class
`.nut--phep` và `data-key` riêng. Màn hình `.man-hinh` nền `#022c22`, chữ `#4ade80`, phông
monospace, căn phải, gồm hai dòng `.phep-tinh` và `.ket-qua` (cỡ chữ 34px).

```css
.ban-phim { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.man-hinh { background-color: var(--man-nen); color: var(--chu-xanh); text-align: right; }
```

**Kỹ thuật.** Ba màu chính lấy đúng mã đề bài: `--chu-xanh: #4ade80`, `--nut-phep: #0d6efd`,
`--nut-xoa: #dc2626`. `js/script.js` tự viết bộ tính biểu thức theo quy tắc ưu tiên (nhân/chia
trước, cộng/trừ sau) thay vì dùng `eval`, nên `12 + 8 × 3` cho ra `36`, `(7 + 3) × 2` cho ra `20`
và `10 % 3` cho ra `1`. Danh sách phím không gõ cứng mà suy ra từ chính lưới nút:

```js
const danhSachPhim = cacNut.map((nut) => nut.dataset.key);
const cacPhep = "+-×÷%".split("").filter((kyTu) => danhSachPhim.includes(kyTu));
const nutTheoPhim = cacNut.reduce((banDo, nut) => banDo.set(nut.dataset.key, nut), new Map());
```

Nhờ đó thêm một nút vào HTML là phím đó có ngay cả trên bàn phím vật lý.

**Tương tác.**

| Cách nhập | Phím |
| --- | --- |
| Chuột | Bấm trực tiếp vào nút trên lưới |
| Số và phép tính | `0-9`, `.`, `+`, `-`, `*`, `/`, `%`, `(`, `)` |
| Tính kết quả | `Enter` hoặc `=` |
| Xóa tất cả | `Esc` hoặc `Delete` |
| Xóa một ký tự | `Backspace` |

**Chi tiết xử lý.**

- **Phím `%` đã có mặt** ở góc dưới bàn phím, đúng số ô mà đặc tả liệt kê.
- **CSS trùng lặp đã gộp.** Hai lớp ẩn trực quan `.thong-bao` và `.an-bia` dùng chung một khối
  duy nhất thay vì lặp lại thuộc tính.
- **Tiếp cận.** Mỗi lần bấm, vùng `role="status"` thông báo cho trình đọc màn hình
  ("Đã nhấn 7", "Kết quả là 36", "Biểu thức không hợp lệ"); `.nut:focus-visible` vẽ viền màu
  `--chu-xanh`.
- **Responsive.** `@media (max-width: 380px)` cho `.may-tinh` chiếm `width: 100%`, giảm padding còn
  12px và hạ nút xuống cỡ chữ 17px để bàn phím 4 cột không tràn màn hình điện thoại.
- **Chế độ tối + giảm hiệu ứng.** Cả hai khối `@media` đều có mặt như mọi bài khác.

## Bài 16 — Quản lý danh sách việc cần làm

![Giao diện bài 16](screenshots/ex16.png)

**Mục tiêu.** Ứng dụng thêm – hoàn thành – xoá công việc, tự đếm số việc còn lại và giữ được dữ
liệu sau khi tải lại trang.

**Bố cục.** `<main class="ung-dung">` cho toàn bộ ứng dụng và `<footer class="ung-dung__chan">`
cho dòng đếm ở đáy thẻ. Khung `.ung-dung` rộng 600px, nền trắng, bo góc 12px, shadow
`0 14px 34px rgba(0,0,0,0.1)`; header `.tieu-de` nền `#6d28d9` chữ trắng, padding `18px 24px`.

**Kỹ thuật.** Danh sách giữ trong mảng `danhSach` (`{ id, ten, hoanThanh }`) và mỗi lần thay đổi,
`js/script.js` dựng lại `<li>` bằng DOM API — không dùng `innerHTML` với chuỗi.

```js
const idKeTiep = danhSach.reduce((max, viec) => Math.max(max, viec.id), 0) + 1;
```

**Tương tác.**

| Thao tác | Cách thực hiện |
| --- | --- |
| Thêm việc | Gõ vào ô nhập rồi bấm **Thêm** hoặc phím `Enter`; ô trống bị chặn và báo lỗi đỏ |
| Đánh dấu hoàn thành | Bấm ô kiểm `.o-kiem` hoặc cả dòng → thêm class `done`, chữ gạch ngang `#9ca3af` |
| Xoá việc | Bấm nút **Xoá** (`#fde2e2` / `#b91c1c`) → phần tử bị loại khỏi mảng và khỏi DOM |
| Đếm việc còn lại | `<footer>` luôn hiển thị đúng mẫu "Còn X việc chưa hoàn thành", kể cả khi X = 0 |

**Chi tiết xử lý.**

- **Ô kiểm vẽ lại theo thiết kế** — `appearance: none`, khung vuông bo góc 6px, dấu tích màu
  trắng khi chọn, không dùng ô mặc định của trình duyệt.
- **Giữ tiêu điểm bàn phím** — `veDanhSach()` ghi lại ô đang nhận focus trước khi
  `replaceChildren()`, rồi khôi phục sau khi vẽ; nếu dòng đó bị xoá thì tiêu điểm chuyển về ô nhập.
- **Lưu trữ cục bộ** — mảng công việc ghi vào `localStorage` sau mỗi thao tác và nạp lại khi mở trang.
- **Ảnh chụp kiểm chứng lỗi.** Dòng dưới là trạng thái báo lỗi khi để ô nhập trống.

![Báo lỗi khi ô nhập trống](screenshots/ex16-trong.png)

- **Responsive, chế độ tối, tiêu điểm.** Đủ ba khối `@media`; `@media (max-width: 480px)` giảm đệm
  của trang xuống `20px 10px` và rút đệm của `.thanh-nhap`, `.danh-sach`, `.bao-loi`,
  `.ung-dung__chan` còn 16px để khung 600px vừa màn hình điện thoại; `:focus-visible` vẽ viền cho
  ô nhập, nút thêm và ô kiểm.

## Bài 17 — Kiểm tra dữ liệu biểu mẫu

![Giao diện bài 17](screenshots/ex17.png)

**Mục tiêu.** Kiểm tra dữ liệu biểu mẫu đăng ký ngay phía trước khi gửi, báo lỗi riêng cho từng
trường và phản hồi ngay khi người dùng gõ.

**Bố cục.** Form `Đăng ký tài khoản` nằm trong `<main class="page">`, gồm 4 trường đều mang
`required` và `aria-required="true"`. Form đặt `novalidate` để trình duyệt không tự báo lỗi, toàn
bộ phản hồi do JavaScript điều khiển.

**Kỹ thuật.** `js/script.js` dựng bảng quy tắc `rules`, mỗi quy tắc trả về `null` khi hợp lệ hoặc
chuỗi mô tả lỗi khi sai. Tên class, tên biến và thuộc tính `id` dùng tiếng Anh (`form-card`,
`field`, `message`, `status`, `rules`, `validate`) cho dễ đọc.

```js
const validateForm = () => rules.reduce((isValid, field) => validate(field) && isValid, true);
```

**Tương tác.**

| Trường | Quy tắc |
| --- | --- |
| Họ và tên | Không trống, tối thiểu 2 ký tự |
| Email | Có `@` và phần tên miền hợp lệ theo biểu thức chính quy |
| Mật khẩu | Tối thiểu 6 ký tự |
| Xác nhận mật khẩu | Không trống, khớp chính xác với ô Mật khẩu |

Việc kiểm tra chạy ở ba thời điểm: khi gõ (`input`), khi rời ô (`blur`) và khi bấm **Đăng ký**.
Nhờ mốc `blur`, một ô bỏ trống sau khi người dùng đi qua đã báo "Không được để trống" chứ không
chờ đến lúc gửi form.

**Chi tiết xử lý.**

- Ô hợp lệ nhận class `valid` (viền `#16a34a`), ô sai nhận class `invalid` (viền `#dc2626`,
  nền `#fef2f2`); dòng `.message` bên dưới hiển thị `✓ Hợp lệ` hoặc `✗ <mô tả lỗi>`.
- `aria-invalid` chỉ được gán khi ô thực sự được xét; lúc chưa xét, thuộc tính bị gỡ hẳn thay vì
  đặt `false`.
- Câu trạng thái khi gửi thành công ghi "✓ Dữ liệu hợp lệ — biểu mẫu đã sẵn sàng gửi." vì trang
  không gửi request nào tới máy chủ.
- **Ảnh chụp hai trạng thái.**

| Ô báo lỗi | Ô hợp lệ |
| --- | --- |
| ![Bài 17 - các ô báo lỗi](screenshots/ex17-loi.png) | ![Bài 17 - dữ liệu hợp lệ](screenshots/ex17-hop-le.png) |

- **Responsive, chế độ tối, tiêu điểm.** Đủ ba khối `@media`; `@media (max-width: 480px)` giảm đệm
  trang xuống `20px 10px` và đệm `.form-card` còn `20px 16px 22px`. `:focus-visible` xuất hiện ở
  2 selector, gồm cả `.submit-btn`; `prefers-reduced-motion` tắt `transition` của nút gửi.

## Bài 18 — Bài viết "Bông điên điển"

![Giao diện bài 18](screenshots/ex18.png)

**Mục tiêu.** Trình bày bài viết "Bông điên điển" theo hai cột — phần văn và ảnh minh hoạ — kèm
hộp chuyên đề "Hương vị miền Nam" liệt kê bảy món ăn chia hai cột.

**Bố cục.** `.cot-bai` dùng `display: grid` với `grid-template-columns: 2fr 1fr` (khe 24px): cột
trái là `.noi-dung` gồm hai đoạn văn, cột phải là ảnh `images/diendien.jpg` (600×800,
`loading="lazy"`) bo góc 8px kèm `box-shadow`. Bên dưới là `<aside class="huong-vi">`.

```css
.cot-bai { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; align-items: start; }
.am-thuc { columns: 2; column-gap: 32px; }
```

**Kỹ thuật.** Chữ cái đầu đoạn mở đầu được thả lớn bằng `::first-letter` — cách thả chữ chuẩn —
nên chỉ đoạn thứ nhất có chữ in hoa lớn, các đoạn sau giữ nguyên dòng:

```css
.cot-bai p:first-of-type::first-letter {
  float: left;
  color: var(--cam);
  font-size: 3rem;
  line-height: 0.85;
  padding-right: 8px;
}
```

Tiêu đề `<h1>` màu `#E65100` cỡ 30px; dòng phụ "Món ngon mùa nước nổi" nằm trong `<span>` với
`font-size: 0.6em`, `font-weight: 400` nên tự co theo cỡ của tiêu đề cha.

**Tương tác.** Trang tĩnh, không có JavaScript. Toàn bộ hiệu ứng phân tầng do CSS đảm nhận; đoạn
văn đặt `text-align: justify` để hai cột thẳng mép.

**Chi tiết xử lý.**

- **Tên tệp ảnh theo đúng đề.** Dòng "Tài nguyên hình ảnh" của đề nêu `diendien.jpg`; vì ảnh chưa
  từng xuất hiện ở bài trước nên ảnh được tạo mới — bông điên điển vàng rủ xuống mặt sông — và lưu
  đúng tên `images/diendien.jpg`.
- **Hộp chuyên đề.** `<aside>` nền `#f4fbf4`, viền `2px solid #2E7D32`, tiêu đề in nghiêng, bảy món
  ăn chia 2 cột bằng `columns: 2`.
- **Heading liền mạch.** `<h1>` cho tên bài, `<h2>` cho hộp chuyên đề — không nhảy cấp.
- **Responsive.** `@media (max-width: 640px)` đổi lưới về `1fr`, đưa `columns` về 1 và giảm `<h1>` xuống 26px.
- **Chế độ tối.** `<h1>` và chữ thả chuyển sang `#fb923c`, nền hộp sang `#16261a` với viền `#66bb6a`.
- **Tiếp cận.** Ảnh có `alt="Bông điên điển"` cùng `width`/`height` để tránh nhảy bố cục; hai khối
  `:focus-visible` và `prefers-reduced-motion` đã được bổ sung.

## Bài 19 — Trang địa danh "Mũi Né"

![Giao diện bài 19](screenshots/ex19.png)

**Mục tiêu.** Trang giới thiệu địa danh Mũi Né với một cột ảnh cố định bên trái và khối nội dung
được đóng khung bên phải.

**Bố cục.** Khung `.trang` là lưới `270px 1fr` với `gap: 24px`, `align-items: start` và
`max-width: 900px` tự cân giữa. Cột trái `.cot-trai` đặt ảnh đồi cát trong `<figure>`, bo góc 8px
kèm `box-shadow`; cột phải `.cot-phai` chứa `<h1 class="tieu-de">` và khối `.noi-dung`.

```css
.trang    { display: grid; grid-template-columns: 270px 1fr; gap: 24px; max-width: 900px; }
.noi-dung { padding: 16px; border: 2px dashed var(--vang-vien); border-radius: 8px; }
```

**Kỹ thuật.** Toàn trang dùng serif `"Times New Roman"` cho đúng chất bài viết địa danh. Tiêu đề màu
vàng đồng `#c9a22e` cỡ 28px nét đậm, `line-height: 1.15` kèm `text-shadow: 1px 1px 2px`; khối nội
dung viền nét đứt `2px dashed #e17e1f` bo góc 8px, đệm 16px. Hai đoạn thân bài in nghiêng 15px,
`line-height: 1.65` và `text-align: justify` để liền cả hai mép. Địa danh nhắc lần đầu ("Phan Thiết")
và "Hòn Rom" nổi bật bằng `<strong class="dia-danh">` màu `#c62828`.

```css
.noi-dung p { font-size: 15px; font-style: italic; line-height: 1.65; text-align: justify; }
.tieu-de    { color: var(--vang-dong); font-size: 28px; text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.25); }
.dia-danh   { color: var(--do-dia-danh); font-weight: 700; }
```

**Tương tác.** Trang tĩnh, không có JavaScript — đề bài chỉ yêu cầu dựng bố cục và kiểu chữ.

**Chi tiết xử lý.**

- **Tên tệp ảnh theo đúng đề.** Dòng "Tài nguyên hình ảnh" nêu `muine.jpg`; đề không kèm tệp ảnh nên
  ảnh đồi cát Mũi Né lúc hoàng hôn được tạo mới và lưu đúng tên `images/muine.jpg`.
- **Bán kính và bóng thống nhất.** Ảnh và khối nội dung cùng bo góc 8px, giống quy ước các bài trước.
- **Vì sao cột trái 270px.** Đo trực tiếp trên ảnh mẫu: khối nội dung rộng 457px và viền trái nằm ở
  trục 311px, tức cột ảnh 270px cộng khe 24px. Để cột ảnh 300px như bản trước thì khối chữ hẹp đi
  30px, mỗi dòng thiếu chỗ và chữ vỡ sang một dòng lẻ.
- **Responsive.** `@media (max-width: 640px)` đưa lưới về `1fr` để ảnh nằm trên văn bản và giảm
  `.tieu-de` còn 24px; khung `.trang` vẫn giới hạn `max-width: 900px`.
- **Chế độ tối.** Nền `#141414`, chữ `#e5e5e5`; tiêu đề vàng đồng làm sáng từ `#c9a22e` lên
  `#e3c05a`, `.noi-dung` đổi sang nền `#1f1a10` với viền `#d4a017`, và `.dia-danh` đỏ chuyển
  thành `#ef5350` để vẫn nổi trên nền tối.
- **Tiếp cận.** Ảnh có `alt="Đồi cát Mũi Né"` kèm `width`/`height`; hai khối `:focus-visible` và
  `prefers-reduced-motion` đã được bổ sung.

## Bài 20 — Phòng thí nghiệm hiệu ứng ảnh (CSS3 Filter & SVG)

![Giao diện bài 20](screenshots/ex20.png)

**Mục tiêu.** Một tấm ảnh hoa hồng và 13 nút chuyển nhanh 13 hiệu ứng khác nhau: Gray, Xray,
Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha.

**Bố cục.** `<main class="trang">` chứa lần lượt 13 `<input type="radio" class="bo-chon">` đặt
**trước** các khối khác, một `<svg>` khai báo bộ lọc, `.khung-anh` rộng 406px nền `#151c21` bo góc
14px chứa `img.hoa-hong` cùng dòng chữ "Special For You", và `.thank-nut` gồm hai hàng `.hang-nut`
nền `#1d272d` viền `#2b353d`. Toàn trang dùng nền `#070c11`.

**Kỹ thuật.** Cấu trúc bắt buộc của đề chỉ có `index.html`, `css/style.css`, `images/` —
**không có tệp JS**, nên toàn bộ 13 hiệu ứng chuyển bằng radio ẩn + selector `:checked`, hoàn toàn
bằng CSS:

```css
#hf-wave:checked ~ .khung-anh .hoa-hong { filter: url(#sao); }
#hf-wave:checked ~ .thank-nut [for="hf-wave"] { background-color: #026efd; }
```

Chính vì các `<input>` nằm trước `.khung-anh` trong DOM mà selector chị em `~` hoạt động được —
đây là lý do cấu trúc HTML của bài này trông khác các bài khác.

**Tương tác.** Bấm một nhãn `.nut` tương ứng với việc chọn radio `name="hieu-ung"`; trình duyệt
đảm nhiệm việc loại trạng thái chọn khỏi 12 nút còn lại, nên không cần JavaScript để bảo đảm "một
hiệu ứng tại một thời điểm".

| Nút | Hiệu ứng áp dụng cho `.hoa-hong` |
| --- | --- |
| Gray | `grayscale(1)` — trạng thái mặc định |
| Xray | `invert(1) grayscale(1) brightness(1.7) contrast(2.4)` |
| Invert | `invert(1)` |
| FlipH / FlipV | `transform: scaleX(-1)` / `scaleY(-1)` |
| Glow | hai lớp `drop-shadow` màu vàng – cam |
| Shadow / Bold Shadow / DropShadow | `drop-shadow` lệch nhẹ / lệch đậm không mờ / đổ thẳng xuống |
| Blur | `blur(5px)` |
| Wave | `filter: url(#sao)` — `<feTurbulence>` + `<feDisplacementMap>` tạo gợn sóng |
| Mask | `mask-image: linear-gradient(115deg, …)` làm mờ dần hai cạnh |
| Alpha | `opacity(0.35)` |

**Chi tiết xử lý.**

- **Ảnh dùng lại từ bài 05.** Đề chỉ liệt kê ảnh hoa hồng ở bài 05 nên bài này lấy lại tệp đó, đổi
  tên theo quy ước tiếng Anh viết thường: `ex05/images/Rose.gif` → `ex20/images/hoahong.gif`.
- **Chữ vàng ánh kim.** Dòng "Special For You" đặt ở Times New Roman 26px nghiêng đậm, nét chữ tô
  bằng `background-image: linear-gradient(...)` + `background-clip: text`; khối `@supports` bảo đảm
  trình duyệt không hỗ trợ vẫn hiển thị `#ffd700`.
- **Thanh nút đo theo ảnh mẫu.** Mỗi nhãn `.nut` cao 33px: chữ 15px trong dòng cao 17px,
  `padding: 7px 14px` và viền 1px; hai hàng cách nhau 8px và cách khung ảnh 22px.
- **Bộ lọc SVG có động.** `<animate>` trên `baseFrequency` làm gợn sóng chạy liên tục với `dur="12s"`.
- **Responsive.** `@media (max-width: 560px)` giảm padding trang, cỡ chữ nghệ thuật và cỡ chữ nút.
- **Bảng màu cố định.** Trang mô phỏng phòng rửa ảnh nên khung `#151c21` và nút `#1d272d` phải nằm
  trên nền tối `#070c11` ở mọi hệ thống; vì vậy bài này không ghi đè theo
  `prefers-color-scheme` — ảnh chụp ở chế độ sáng và chế độ tối trùng nhau từng pixel.
- **Tiếp cận.** `<h1 class="an-bia">` cho nhãn ẩn, `role="group"` + `aria-label` cho thanh nút,
  `.bo-loc-svg` đặt `aria-hidden="true"` và `focusable="false"`, và 13 selector
  `#hf-…:focus-visible ~ .thank-nut [for="…"]` để bàn phím chọn được hiệu ứng.
- **Giảm hiệu ứng.** `@media (prefers-reduced-motion: reduce)` tắt `transition` 0.45s.

## Bài 21 — Cổng thông tin 4 vùng với CSS Grid Areas

![Giao diện bài 21](screenshots/ex21.png)

**Mục tiêu.** Dựng cổng thông tin gồm bốn vùng `banner`, `menu`, `main`, `qc` bằng sơ đồ vùng CSS
Grid, thay cho cách chia `<frameset>` đã lỗi thời.

**Bố cục.** `.cong-thong-tin` khai báo sơ đồ vùng — điểm khác biệt cốt lõi của bài:

```css
.cong-thong-tin {
  display: grid;
  grid-template-columns: var(--rong-menu) 1fr var(--rong-qc); /* 148px · 1fr · 118px */
  grid-template-rows: var(--cao-banner) auto;                  /* 54px · vừa nội dung cột cao nhất */
  grid-template-areas:
    "banner banner banner"
    "menu   main   qc";
  column-gap: var(--khe-cot);     /* 16px */
  width: min(var(--ro-dai), 100%); /* 795px, tự co theo màn hẹp */
  margin-inline: auto;             /* căn giữa trang */
}
```

Kích thước lấy trực tiếp từ ảnh mẫu: hàng hai là `148 + 16 + 498 + 16 + 118 = 796px`, đúng bề rộng
khối nội dung trong ảnh. Ảnh mẫu chụp ở cửa sổ ~795px nên khối lấp kín chiều ngang; vì vậy trang
dùng `width: min(795px, 100%)` thay vì bề rộng cố định — cửa sổ hẹp hơn thì cột `main` co lại, cửa
sổ rộng hơn thì `margin-inline: auto` đặt khối vào **giữa trang** (kiểm chứng bằng ảnh chụp
ở cửa sổ 1280px: phần nền trắng hai bên là 243px và 242px — gần như bằng nhau).

| Vùng | Kích thước đo từ ảnh mẫu | Style |
| --- | --- | --- |
| `banner` | cao 54px, tràn 3 cột | đỏ `#c7232a`, `padding: 0 16px`, Flex `align-items: center`, `gap: 12px` |
| `menu` | rộng 148px | chuyển sắc `#c7232a → #8f000a`, `padding: 10px 0`, chữ trắng 10px |
| `main` | rộng 498px | `padding-top: 14px`, không thụt lề trái |
| `qc` | rộng 118px | Flex cột `gap: 11px`, `padding: 12px 9px 0` |

Banner đặt `images/logo.gif` (thu nhỏ còn 38×38 qua `object-fit: cover`) cạnh
`<h1 class="banner__tieu-de">` "Hệ thống bài tập Lập trình Web" — chữ trắng đậm 16px. Vùng `qc` xếp
hai ảnh quảng cáo `qcao1.gif`, `qcao2.gif` co theo cột bằng `width: 100%`.

**Kỹ thuật.** Mỗi liên kết trong menu trỏ tới một id có thật trong trang, nên không có liên kết chết:

```html
<a class="menu__item" href="#bai-css">CSS và bố cục hiện đại</a>
<span class="moc" id="bai-css"></span>
```

Vùng `main` là một `<article>` chứa thứ tự: `<h2>` đỏ 18px, danh sách chủ đề nằm trong dải vàng
`#fee188`, rồi tới khung trắng viền `#ededed` chứa nội dung mẫu.

**Tương tác.** Bấm một mục menu cuộn tới mốc tương ứng trong `.main`. Trang tĩnh, không dùng JavaScript.

**Chi tiết xử lý.**

- **Đổi tên tệp theo quy ước môn học.** Đề ghi `Logo.gif`, `Nen_banner.jpg`, `Qcao1.gif` nên các tệp
  được viết hoa–thường lại thành `logo.gif`, `nen_banner.jpg`, `qcao1.gif`, `qcao2.gif`.
- **Khối gọn theo nội dung, không tràn màn hình.** Hàng hai khai báo `auto` và khối **không** đặt
  `min-height: 100vh`, nên cột menu đỏ dừng đúng ở đáy ảnh quảng cáo cuối (đo được: khối cao 344px
  trong cửa sổ 700px). Nếu đặt `min-height: 100vh`, cột menu kéo dài tới đáy màn hình và tạo khoảng
  trống dài vô nghĩa như bản trước.
- **Bốn ảnh đều tự tạo cho riêng bài này.** `nen_banner.jpg` (1280×320) là toàn cảnh Đà Nẵng ban ngày
  có cầu Rồng, phủ gradient đỏ `rgba(199,35,42,.985)`. Ảnh mẫu có banner đỏ **phẳng tuyệt đối**
  (đo trên PNG: mọi pixel đều `#c7232a`, độ lệch 0), nên lớp phủ phải gần như kín — để 0.92 thì ảnh
  nền xuyên qua làm banner lệch tới 21 bậc đỏ, nhìn thấy bằng mắt thường. Sau khi tăng lên 0.985,
  độ lệch còn 4 bậc (ΔE < 2, không phân biệt được). Hai tệp GIF quảng cáo giữ nguyên 255×340, hiển thị ở bề rộng 100px.
- **Dải vàng là `list-style: none` + `::before`.** Ảnh mẫu có dấu đầu dòng sát nhau trên một hàng nên
  `li { display: inline }` và dấu `\2022` sinh bằng `li::before { margin-right: 7px }`; đo lại được
  các cụm chữ bắt đầu tại cột 198, 269, 368 — khớp ảnh mẫu trong phạm vi 1px.
- **Ba cỡ chữ khác nhau trong cùng khối `main`.** `.bai-tap__chu-de` dùng `line-height: 15px` để dải
  vàng cao đúng 31px, còn `.bai-tap__mau` dùng `line-height: 13px` để ba dòng chữ căn giữa chiếm
  khoảng 201–224px như ảnh; `.bai-tap__yeu-cau` giữ `line-height: 18px`.
- **Đường dẫn CSS tương đối.** Vì `style.css` nằm trong thư mục `css/`, quy tắc nền viết
  `url("../images/nen_banner.jpg")`.
- **Responsive.** `@media (max-width: 768px)` đổi `grid-template-columns` về `1fr`, sơ đồ vùng thành
  `"banner" "menu" "main" "qc"` một cột, `.menu` chuyển sang Flex `flex-wrap: wrap` và khối thêm
  `padding-inline: 8px` vì `body` không còn đệm ngang.
- **Chế độ tối và tiêu điểm.** `@media (prefers-color-scheme: dark)` làm tối `body`, `.bai-tap__khung`,
  dải vàng và đổi màu `<h2>`; menu có `:focus-visible` viền trắng `outline-offset: -2px`.
- **Giảm hiệu ứng.** `@media (prefers-reduced-motion: reduce)` tắt `transition` của `.menu__item`.

## Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

![Giao diện bài 22 ở chế độ Tối](screenshots/ex22.png)

**Mục tiêu.** Một nút gạt đổi toàn bộ bảng màu của trang giữa chế độ Sáng và Tối, lưu lựa chọn
giữa các lần mở, minh hoạ đúng ưu điểm của CSS Custom Properties.

**Bố cục.** `.thanh-dau` dùng Flexbox `justify-content: space-between`: bên trái là tiêu đề
"Chế độ Tối / Sáng", bên phải là `.cong-tat` hình viên thuốc **64px × 32px** với chấm tròn trắng
26px trượt `translateX(32px)`.

**Kỹ thuật.** Bảng màu khai báo một lần trong `:root` (chế độ Sáng) và được ghi đè trong `body.toi`
(chế độ Tối) — không phải viết lại quy tắc chọn từng phần tử:

| Biến | Sáng `:root` | Tối `body.toi` |
| --- | --- | --- |
| `--nen` | `#ffffff` | `#0f172a` |
| `--chu` | `#0f172a` | `#e2e8f0` |
| `--the` | `#f1f5f9` | `#1e293b` |
| `--vien` | `#e2e8f0` | `#334155` |
| `--nhan` | `#2563eb` | `#60a5fa` |

**Tương tác.** `js/script.js` có `toggleTheme()` thêm/xóa `.toi` trên `<body>`, đồng bộ
`aria-checked` và lưu vào `localStorage` theo khoá `cse122-ex22-chu-de`; giá trị đã lưu được nạp lại
khi mở trang.

```js
const ganChuDe = (toi) => {
  document.body.classList.toggle("toi", toi);
  capNhatNut(nut, toi);
  luu(toi);
};
```

**Chi tiết xử lý.**

- **Mở trang ở chế độ Tối.** `<body class="toi">` — trùng khớp ảnh mẫu. Ảnh dưới là trạng thái
  sau khi gạt sang Sáng.

![Giao diện bài 22 chế độ Sáng sau khi bật nút](screenshots/ex22-sang.png)
- **Chuyển màu mượt, không giật.** Mọi thuộc tính đổi màu mang `transition: 0.35s` qua biến
  `--thoi-gian`, nên bảng màu tan dần.
- **Đây là bài duy nhất không dùng `prefers-color-scheme: dark`** — mục tiêu của bài là nút gạt do
  người dùng điều khiển, nên cơ chế chuyển đề tài đặt ở JavaScript và `:root`/`body.toi`.
- **An toàn khi storage bị chặn.** `docLuu()`/`luu()` bọc `try…catch`, nên mở trang qua `file://`
  vẫn chạy được.
- **Responsive.** `@media (max-width: 560px)` đổi `.thanh-dau` sang cột để nút gạt không tràn màn.
- **Tiếp cận.** Nút gạt là `role="switch"` với `aria-checked` và nhãn đổi theo trạng thái;
  `.cong-tat:focus-visible` và `a:focus-visible` giữ viền tiêu điểm;
  `@media (prefers-reduced-motion: reduce)` tắt hiệu ứng chuyển màu.

## Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

![Giao diện bài 23](screenshots/ex23.png)

**Mục tiêu.** Lưới ảnh ba cột, mỗi ảnh phóng to mượt khi rê chuột và hiện lớp phủ chú thích có tên
địa danh.

**Bố cục.** `<section class="luoi-anh">` chứa sáu `<figure class="anh">`; mỗi figure có `<img>` và
`<figcaption class="lop-phu">`. Phần đầu trang lấy nguyên văn hai dòng chữ trong ảnh mẫu: `<h1>`
"Thư viện ảnh — Hiệu ứng Hover" và dòng dẫn "Rê chuột lên ảnh để thấy hiệu ứng phóng to (zoom) và
lớp phủ chú thích."

**Kỹ thuật.** Ba thuộc tính phối hợp tạo hiệu ứng — `overflow: hidden` cắt phần ảnh phóng tràn ra,
`transform: scale()` phóng ảnh chứ không phóng khung nên chữ không bị to theo, và `position: absolute`
ghép lớp phủ vào đáy ảnh:

```css
.luoi-anh { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.anh      { position: relative; overflow: hidden; border-radius: 12px; }
.anh img  { height: 180px; object-fit: cover; transition: transform 0.45s ease; }
.anh:hover img, .anh:focus-within img { transform: scale(1.12); }
.lop-phu  { position: absolute; inset: auto 0 0 0;
            background-image: linear-gradient(to top, rgba(0,0,0,0.82), rgba(0,0,0,0)); }
```

`.lop-phu` chuyển sắc từ trong suốt xuống đen làm nổi tên địa danh màu trắng.

**Tương tác.** Rê chuột vào ảnh → ảnh phóng `1.12` trong 0.45s và lớp phủ hiện tên; rời chuột → ảnh
trả về `scale(1)`. Vì bộ chọn gồm cả `:focus-within`, bàn phím cũng xem được chú thích.

**Chi tiết xử lý.**

- **Ảnh dùng lại từ bài 11 và bài 14.** Sáu ảnh chính là bộ ảnh kỳ quan đã nộp, giữ nguyên tên
  `1-vinh-ha-long.jpg` … `6-phong-nha.jpg`; đề bài 23 không liệt kê lại từng tệp.
- **Mọi thẻ ảnh đủ `alt`, `width`, `height`, `loading="lazy"`** — 640×480, `object-fit: cover` cắt
  còn chiều cao 180px mà không méo tỉ lệ.
- **Bố cục ngữ nghĩa.** `<figure>` + `<figcaption>` thay cho `<div>` chứa ảnh trần.
- **Responsive.** Lưới rút về 2 cột ở `≤ 900px` và 1 cột ở `≤ 600px`.
- **Chế độ tối.** `:root` ghi đè trong `@media (prefers-color-scheme: dark)` — nền `#141414`,
  khung `#1f1f1f`, bóng đổ đậm hơn.
- **Tiếp cận và giảm hiệu ứng.** Khối `:focus-visible` vừa bổ sung;
  `@media (prefers-reduced-motion: reduce)` đặt lại `transition` cho toàn bộ phần tử.

## Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

![Giao diện bài 24](screenshots/ex24.png)

**Mục tiêu.** Bảng giá ba gói Starter / Pro / Team, gói giữa nổi bật hơn hai gói còn lại và các nút
hành động thẳng hàng ở đáy dù số dòng tính năng khác nhau.

**Bố cục.** `<section class="luoi-goi">` là lưới `repeat(3, 1fr)` chứa ba `<article class="goi">`;
mỗi thẻ gồm nhãn, tên gói, giá, danh sách tính năng và nút. Gói giữa mang thêm class `.hot`.

**Kỹ thuật.** Mỗi thẻ `.goi` là một cột Flexbox dọc và `.goi__danh-sach { flex: 1 }` chiếm hết phần
trống — đó là lý do ba nút "Bắt đầu", "Đăng ký ngay", "Liên hệ" nằm thẳng hàng ở đáy dù gói Starter
có 3 dòng còn gói Pro có 4 dòng:

```css
.goi { display: flex; flex-direction: column; }
.goi__danh-sach { flex: 1; }

.goi.hot {
  border: 2px solid #4f46e5;
  transform: translateY(-10px);
  box-shadow: 0 18px 34px rgba(79, 70, 229, 0.22);
}
```

**Tương tác.** Bảng có ba `<button type="button">`; đề bài yêu cầu dựng giao diện nên các nút không
gắn handler. Tương tác thật của bài nằm ở trạng thái `:hover` trên nút và trên thẻ gói, cộng với
`:focus-visible` cho bàn phím.

**Chi tiết xử lý.**

- **Bảng nội dung hiển thị.**

| Gói | Nhãn | Giá | Số tính năng | Nút |
| --- | --- | --- | --- | --- |
| Starter | Cơ bản | 0₫/tháng | 3 | Bắt đầu |
| Pro | Phổ biến nhất | 499₫/tháng | 4 | Đăng ký ngay |
| Team | Nâng cao | 1.2tr/tháng | 3 | Liên hệ |

- **Heading liền mạch.** `<h1>` "Bảng giá khoá học" ở header, `<h2 class="goi__ten">` cho từng gói.
- **Không có ảnh.** Đề bài 24 không liệt kê tài nguyên hình ảnh, nên trang chỉ dùng chữ và khối màu.
- **Responsive.** `@media (max-width: 768px)` đổi `repeat(3, 1fr)` về `1fr`, giảm khe xuống 18px và
  bỏ `translateY` của gói Pro (`transform: none`) để thẻ cuối không bị cắt.
- **Chế độ tối và tiếp cận.** `@media (prefers-color-scheme: dark)` làm tối nền và thẻ; thẻ có
  `aria-label`; `:focus-visible` xuất hiện ở 3 selector.

## Bài 25 — Trang du lịch với Navbar & Grid (Bootstrap 6)

![Giao diện bài 25](screenshots/ex25.png)

**Mục tiêu.** Dựng lại trang du lịch của giáo trình bằng **Bootstrap 6.0.0-alpha.2** thay vì CSS
tự viết: thanh định hướng tự giãn thành hàng ngang ở màn rộng và thu vào drawer ở màn hẹp, khối
Hero nổi trên nền xám, lưới 12 cột xếp ba thẻ địa danh cạnh nhau và **ba ảnh thẻ cao bằng nhau**.

**Bố cục.** Toàn bộ khung do tiện ích Bootstrap đảm nhiệm:

| Vùng | Selector trong đề | Cách Bootstrap 6 dựng |
| --- | --- | --- |
| Thanh định hướng | `.navbar lg:navbar-expand bg-primary` | `bg-primary` tô xanh; giãn thành hàng ngang từ `@container (width>=1024px)` |
| Nút và menu | `.navbar-toggler` + `.navbar-nav ms-auto` | nút ẩn/hiện kéo `<dialog class="drawer drawer-end">` |
| Khung nội dung | `.container` + `main.py-7` | rộng 1200px từ 1280px, lề trong 12px |
| Khối Hero | `.p-7.mb-7.bg-white.rounded-5.shadow-sm` | đệm 1.5rem, cách dưới 1.5rem, bo góc lớn |
| Lưới thẻ | `.row.g-7` > `.md:col-4` | flex + `gap`, mỗi thẻ chiếm 4/12 cột từ 768px |
| Thẻ | `.card.h-100.shadow-sm` | `height:100%` nên cả ba thẻ cùng chiều cao |
| Chân trang | `.bg-black.fg-white.text-center.py-5.mt-7` | nền đen, chữ trắng, đệm 1rem |

**Kỹ thuật.** Tệp `css/style.css` chỉ còn những gì Bootstrap không làm thay — đáng chú ý nhất là
dòng bắt buộc của đề bài về chiều cao ảnh, và khai báo lại phông chữ để cách ngắt dòng khớp mẫu:

```css
/* Đề bài yêu cầu viết tay: ba ảnh thẻ luôn cao bằng nhau */
.card-img-top {
  height: 180px;
  object-fit: cover;
}

/* Mẫu dựng trên phông thân rộng; nếu để phông mặc định của Windows
   (Segoe UI, hẹp hơn ~15%) thì câu chữ sẽ ngắt dòng khác và ba nút
   "Xem thêm" mất thẳng hàng. Bốn biến sau là bảng màu riêng của bài:
   media query tối và vòng focus đọc qua biến, không viết hex trực tiếp. */
:root {
  --bs-body-font-family: "DejaVu Sans", Verdana, "Segoe UI", sans-serif;
  --brand-primary: rgb(0 135 254);
  --surface-dark: #1b1d21;
  --border-dark: #33373d;
  --hairline-dark: #2a2d31;
}

[id] { scroll-margin-block-start: 5rem; }
.card:target { outline: 2px solid var(--brand-primary); outline-offset: 3px; }
```

Vì `.card-img-top` đặt chiều cao cố định còn `object-fit: cover` cắt ảnh giữa chừng, tỉ lệ gốc của
mỗi tệp ảnh không bị méo — ba ảnh có kích thước gốc khác nhau (bãi biển, thác, đỉnh núi) đều hiển
thị trong đúng dải 180px như mẫu.

**Tương tác.** Bốn tương tác thật đã kiểm chứng bằng DevTools Protocol trên trang đang chạy:

- **Nút hamburger ↔ drawer.** Ở màn hẹp, `<button class="btn-icon navbar-toggler"
  data-bs-toggle="drawer" data-bs-target="#menu">` mở `<dialog class="drawer drawer-end" id="menu">`;
  nút ✕ trong `.drawer-header` đóng bằng `data-bs-dismiss="drawer"`. Đóng/mở bằng phím `Esc` và
  nhấp nền mờ cũng hoạt động vì drawer là `<dialog>` thật.
- **Điều hướng bằng neo trong trang.** Ba `.nav-link` không còn `href="#"` mà trỏ tới
  `#gioi-thieu` (Hero), `#diem-den` (lưới thẻ) và `#lien-he` (chân trang); thương hiệu là `#top` —
  băm mảnh hợp lệ theo đặc tả HTML, trình duyệt cuộn lên đầu trang mà không cần phần tử nào mang
  id đó. Ở 375px, đo được `dialog.open` chuyển `true` khi bấm hamburger rồi `false` sau khi bấm
  "Liên hệ", đồng thời `location.hash === "#lien-he"` và `scrollY = 562`.
- **Đóng drawer bằng mười dòng module.** Ban đầu gắn `data-bs-dismiss="drawer"` vào ba `.nav-link`
  cho khỏi viết JS, nhưng đo ra hai lỗi một lúc: drawer **không đóng** và `preventDefault` của cơ
  chế dismiss **chặn luôn việc nhảy neo** (`location.hash` rỗng). Tệp HTML vì thế giữ lại đúng một
  khối `<script type="module">` nhỏ: khi drawer đang mở thì bấm link sẽ kích vào nút
  `.btn-close` có sẵn — dùng lại chính cơ chế Bootstrap đã dựng thay vì gọi `dialog.close()` và bỏ
  sót trạng thái của framework.
- **Giãn hàng ngang.** Từ màn rộng, variant `lg:navbar-expand` đưa `.navbar-nav` ra thanh trên và ẩn
  toggler đi; liên kết "Trang chủ" mang `.active` + `aria-current="page"`.
- **Deeplink cho ba nút "Xem thêm".** Mỗi `<article class="card">` mang id
  `#vinh-ha-long` / `#thac-ban-gioc` / `#fansipan`; nút tương ứng trỏ về id của chính nó kèm
  `aria-label` ("Đi tới thẻ Vịnh Hạ Long") nên người đọc bảng phím vẫn hiểu nút làm gì. CSS viền
  `.card:target` bằng `var(--brand-primary)` — đo trên `ex25/index.html#fansipan`:
  `matches(':target') === true`, `outline: rgb(0, 135, 254) 2px`.
- **Hover.** `.nav-link` đổi màu chữ, `.btn-outline` đảo nền–viền, `.card` giữ bóng đổ `shadow-sm`.

**Chi tiết xử lý.**

- **Bootstrap 6 đổi API so với 5 — đây là các điểm dễ sai nhất và đã kiểm tra trên tệp CSS thật:**
  - **Variant phân tầng viết bằng dấu hai chiều:** `lg:navbar-expand`, `md:col-4` — không còn
    `navbar-expand-lg` / `col-md-4`.
  - **Hai cơ chế phân tầng khác nhau trong cùng một phiên bản:** `md:col-4` nằm trong `@media
    (width>=768px)`, còn `lg:navbar-expand` nằm trong **`@container (width>=1024px)`** vì `.navbar`
    mang `container-type: inline-size`. Muốn biết một variant giãn theo cửa sổ hay theo phần tử cha
    phải xem trực tiếp tệp CSS, không suy luận từ tên; "lg" của 6 cũng là 1024px chứ không phải
    992px của 5. Khi giãn, chính framework ẩn nút bằng `.navbar-expand .navbar-toggler{display:none
    !important}` và trải `.drawer` vào hàng ngang bằng loạt `!important` — đó là `!important` của
    Bootstrap, không phải của bài.
  - **Khe lưới dùng `gap`:** `.row` co giãn theo `gap: var(--bs-gutter-y) var(--bs-gutter-x)` nên
    `row g-7` cho khe 24px cả hai chiều (Bootstrap 5 dùng `margin`/`padding` âm).
  - **`data-bs-theme="dark"`** thay cho `.navbar-dark`; **`.fg-white`** thay cho `.text-white`;
    **`.fs-3xl`** thay cho `.display-*`; **`.btn-outline.theme-primary`** thay cho
    `.btn-outline-primary`. `.card-title` / `.card-text` vẫn giữ nguyên vai trò đánh dấu ngữ nghĩa.
  - **Thẻ `<script>` phải có `type="module"`** — bundle 6 phát hành dạng module ES, kết thúc bằng
    `export{...,Drawer,Toggler,...}` và **không gán vào `window.bootstrap`** như 5. Bỏ thuộc tính này
    thì trình duyệt báo lỗi cú pháp ở dòng `export` và toàn bộ JS chết: drawer không mở.
- **Phông chữ là lý do thật của dòng `--bs-body-font-family`.** Đo bằng `canvas.measureText`: mẫu
  render trên phông thân rộng. Segoe UI hẹp hơn 13–19% khiến thẻ "Đỉnh Fansipan" chỉ còn 1 dòng
  trong khi mẫu có 2 dòng, kéo lệch vị trí nút. Verdana khớp ba chuỗi đo độc lập trong sai số 3%.
  DejaVu Sans đứng trước để máy Linux dựng đúng như mẫu gốc, Verdana đỡ lại trên Windows.
- **Hình học đã đo trên ảnh mẫu (viewport 1280px).** Thanh định hướng cao 56px; Hero từ y=80 đến
  y=206; hàng thẻ từ y=230 đến y=579; chân trang từ y=625 đến y=679. Nội dung `.container` chạy từ
  x=52 đến x=1228 (rộng 1176px = 1200 − 2×12 đệm); mỗi thẻ 376px, hai khe 24px →
  `3×376 + 2×24 = 1176`, đúng bằng `.row g-7` mặc định. Ảnh cao 180px theo đúng dòng CSS của đề.
  Bản dựng khớp các số đo này trong ±3px mà **không cần một dòng layout tự viết nào** — bằng chứng
  bố cục nằm hoàn toàn trong framework.
- **CSS của Bootstrap 6 đặt trong `@layer`.** Quy tắc không khai báo tầng luôn có ưu tiên cao hơn
  mọi quy tắc trong tầng, nên `style.css` ghi đè được `object-fit` và vẽ `:focus-visible` mà **không
  cần một lệnh `!important` nào** — đây là cơ chế để giữ tệp CSS tuỳ chỉnh ngắn như trên.
- **Responsive — đã đo bằng DevTools Protocol.** Ở 420px nút hamburger hiển thị, `.navbar-nav` nằm
  trong `<dialog id="menu">` và một cú kích vào nút làm `dialog.open` chuyển thành `true`; ở 1280px
  nút ẩn (`display:none`) và menu trải trên thanh. Lưới `md:col-4` mất hiệu lực dưới 768px nên ba thẻ
  tự xếp một cột. Kết quả giống nhau khi mở tệp thẳng bằng `file://` và khi chạy qua máy chủ tĩnh.
- **Chế độ tối.** Bootstrap đặt `color-scheme: light dark` nên phần lớn màu tự đảo qua
  `light-dark()`. Riêng Hero dùng `bg-white` cố định nên phải đỡ lại trong
  `@media (prefers-color-scheme: dark)` cùng `--bs-card-bg` / `--bs-card-border-color` cho thẻ.
  Ba màu đỡ lại đó (`#1b1d21`, `#33373d`, `#2a2d31`) trước đây viết thẳng trong media query; nay
  chúng là biến khai báo một lần ở `:root` và media query chỉ còn `var(--surface-dark)`…, tức đổi
  bảng màu là sửa đúng một khối.
- **Ảnh có kích thước khai báo.** Cả ba `<img class="card-img-top">` mang `width`/`height` **đúng
  số đo nội tại của tệp** — 342×182, 341×180, 347×182 — cùng `decoding="async"`. Đọc IHDR trực tiếp
  từ nhị phân PNG rồi mới ghi số, không ước lượng; `Runtime.evaluate` xác nhận
  `getAttribute('width')/('height') === naturalWidth/naturalHeight` trên cả ba thẻ. CSS vẫn khoá
  `height:180px` + `object-fit:cover` nên bố cục không đổi, nhưng trình duyệt dựng được hộp ảnh
  trước khi tệp tải xong và hết nhảy bố cục (CLS) — lỗi bị nêu trong góp ý.
- **Ảnh dùng lại, không tạo mới.** Ba tệp sao chép nguyên trạng từ `ex23/images/` — cùng bộ kỳ quan
  bài 11 — và giữ đúng tên `1-vinh-ha-long.jpg`, `3-thac-ban-gioc.jpg`, `4-fansipan.jpg`.
- **Tiếp cận.** `lang="vi"`, `<nav>`/`<main>`/`<section>`/`<article>`, `aria-label` cho lưới,
  `aria-current="page"` cho link đang chọn, `aria-controls`/`aria-expanded`/`aria-label` cho nút
  hamburger, `alt` mô tả cho cả ba ảnh, khối `:focus-visible` cho bàn phím, và `scroll-margin` +
  `:target` để người dùng phím cuộn tới neo rồi vẫn nhìn thấy đích nằm dưới navbar.
- **Tự chứa và không `!important`.** `css/style.css` không có một lệnh `!important` nào; ghi đè dựa
  hẳn vào quy tắc tầng `@layer`. Ba ảnh nằm trong `images/` của bài, chỉ riêng CSS/JS của Bootstrap
  lấy từ CDN — nên lần mở đầu bài này cần kết nối mạng. JavaScript viết tay duy nhất là khối
  `type="module"` nội tuyến mười dòng kể trên, không có tệp `js/` riêng.

## Bài 26 — Form đăng ký CLB Lập trình Web (Bootstrap 6)

![Giao diện bài 26](screenshots/ex26.png)

**Mục tiêu.** Dựng biểu mẫu đăng ký câu lạc bộ bằng **Bootstrap 6.0.0-alpha.2** mà **không viết
một dòng layout nào**: thẻ `card` rộng 720px giữ giữa trang, header xanh lá, lưới hai cột
`md:col-6` tự xếp một cột trên màn hẹp, mọi trường dùng đúng khuân `.form-field` của framework,
ba radio nằm ngang trong `.d-flex.gap-7`, ô đánh dấu `.check`, hai nút `.btn-solid` và một hộp
`.alert` do JavaScript điền kết quả.

**Bố cục.** Bảng dưới là toàn bộ khung; cột phải ghi rõ tiện ích nào của Bootstrap 6 làm việc đó.

| Vùng | Selector trong đề | Cách Bootstrap 6 dựng |
| --- | --- | --- |
| Thẻ biểu mẫu | `.card.shadow-sm.mx-auto` + `max-width:720px` | `.card` bo góc 12px, `.mx-auto` giữ giữa, `.shadow-sm` đổ bóng 2 lớp |
| Header xanh | `.card-header.bg-success.fw-bold.fs-lg` | đệm `8px 16px` (`spacer-3`/`spacer-5`), `.fs-lg` = 20px ở viewport 1280px |
| Lưới trường | `form#frmClb.row.g-5` > `.md:col-6` | `display:flex` + `gap:16px`; `.md:col-6` rộng 50% từ 768px |
| Khuân một trường | `.form-field` | `display:grid; gap:.5rem`, nhãn `justify-self:start`, `margin-bottom:0` |
| Ô nhập | `.form-control` | cao 38px, đệm trong 12px, bo góc 8px, viền `oklch(.84 .008 245)` |
| Nhóm radio | `.form-group` + `.d-flex.flex-wrap.gap-7` | `gap:24px` (`spacer-7`) nên ba radio nằm ngang và tự xuống dòng khi hẹp |
| Ô đánh dấu | `.check` | vuông 20px, `border-radius:33%`, dấu tick là SVG data-URI (`--bs-check-icon-checked`) |
| Hàng nút | `.col-12.text-end` | `text-align:end` đẩy hai nút sang phải, `me-3` tạo khe 8px |
| Hộp kết quả | `.alert.theme-success.mt-5.d-none` | `.alert` đọc `--bs-theme-bg-subtle` / `--bs-theme-fg` / `--bs-theme-border` |

**Kỹ thuật.** `css/style.css` chỉ giữ đúng hai thứ framework không tự quyết: ràng buộc bề rộng đề
bài nêu, và phông chữ — vì mẫu dựng trên phông thân rộng.

```css
/* Ràng buộc duy nhất đề bài yêu cầu viết tay */
.club-card {
  max-width: 720px;
}

/* Đo bằng canvas.measureText: tiêu đề header rộng 379px ở cỡ 20px chữ đậm.
   Verdana cho 378.5px, Segoe UI (phông mặc định Windows) chỉ 318px — hẹp hơn
   16% nên mọi nhãn dài ra, ngắn lại khác mẫu và lưới mất cân đối. */
:root {
  --bs-body-font-family: Verdana, "DejaVu Sans", "Segoe UI", sans-serif;
  --brand-primary: rgb(0 135 254);
  --surface-dark: #1b1d21;
  --border-dark: #33373d;
  --success-deep: #067a41;
}
```

**Tương tác.** `js/script.js` nạp bằng `<script src="js/script.js" defer>` — `defer` giữ đúng thứ
tự: tệp chạy sau khi HTML đã phân tích nên `getElementById('frmClb')` không bao giờ trả `null`, mà
vẫn kết thúc trước `DOMContentLoaded`. Đã kiểm chứng bằng DevTools Protocol: điền họ tên, mã sinh
viên, email, chọn radio "Bootstrap 6" rồi `form.requestSubmit()`, hộp kết quả hiện lên với đúng chuỗi

```
Đăng ký thành công: Nguyen Van A (2551261024 - 64KTPM1) | Kỹ năng: Bootstrap 6
```

- **Gửi hợp lệ** → `preventDefault()`, rồi `checkValidity()` và in dòng
  `Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …` vào `#ketQua`, xoá `.d-none` để hiện hộp.
- **Gửi thiếu** → `reportValidity()` chặn lại và trình duyệt chuyển tiêu điểm vào ô sai đầu tiên
  (đã kiểm chứng: `document.activeElement.id === "hoTen"` khi bỏ trống họ tên, và `=== "email"`
  khi nhập `not-an-email`); hộp kết quả vẫn ẩn.
- **Nút "Nhập lại"** (`type="reset"`) → nghe sự kiện `reset`, xoá chữ và trả `.d-none` về cho hộp.
- Radio và checkbox hoạt động hoàn toàn bằng CSS của framework: `.radio:checked` vẽ đĩa xanh
  `#0087fe` khoét tâm, `.check:checked` vẽ ô xanh có tick, không cần JS.

**Chi tiết xử lý.**

- **Ba định danh và một dấu phân cách đã sửa cho khớp đặc tả.** Đặc tả yêu cầu
  `<form id="frmClb" class="row g-5" data-bs-validate>` nhưng mã trước đây dùng `id="dang-ky"`; ô
  mã sinh viên quy định `id="maSv"` (chữ v thường) nhưng mã dùng `id="maSV"`; chuỗi kết quả quy định
  dấu `|` trước "Kỹ năng:" nhưng mã dùng `/`. Cả ba đã đổi — kèm `<label for>` và mọi tham chiếu
  trong `js/script.js` — nên máy chấm tự động khớp id không còn báo lệch. Đo lại sau sửa:
  `form.id === "frmClb"`, `document.getElementById('maSv') !== null`,
  `label.htmlFor === "maSv"`, và chuỗi in ra đúng `…) | Kỹ năng: Bootstrap 6`.
- **`aria-live="polite"` cho hộp kết quả.** `#ketQua` đã có `role="alert"` nhưng trình đọc màn hình
  chỉ chắc chắn thông báo khi nội dung được chèn động nếu khối mang `aria-live`; đo
  `getAttribute('aria-live') === "polite"` sau khi tải trang.
- **Bảng màu riêng trong `:root`.** `--brand-primary`, `--surface-dark`, `--border-dark` và
  `--success-deep` khai báo một lần ở `:root`; media query tối và vòng `:focus-visible` đọc
  `var(...)` thay vì viết hex thẳng. Giá trị tính toán không đổi (đã so điểm ảnh trước/sau: 0 khác
  nhau ở cả chế độ sáng và tối), chỉ khác ở chỗ sửa màu giờ là sửa một dòng.
- **Hai class trong hướng dẫn không tồn tại ở Bootstrap 6 — đã kiểm tra trên tệp CSS thật (418.457
  byte):** `.alert-success` và `.form-select` xuất hiện **0 lần**. Ở 6, màu của `.alert` lấy từ bộ
  token chủ đề nên phải viết `.alert.theme-success`; còn `<select>` dùng thẳng
  `class="form-control"`. Đây là hai chỗ dễ "cháy" giao diện nhất nếu chép nguyên văn từ tài liệu
  viết cho Bootstrap 5.
- **Khe lưới 6 không còn nằm trong cột.** Bootstrap 5 cho mỗi cột `padding-inline` rồi trừ lệch bằng
  `margin` âm; Bootstrap 6 đặt `gap` thẳng lên `.row`. Đo `getComputedStyle` trên trang đang chạy:
  `.row` có `column-gap:16px`, `.md:col-6` rộng 327px và **`padding-left:0px`**. Vì thế mép trái ô
  nhập đầu tiên nằm đúng bằng mép trong của `.card-body`, không phải thụt vào thêm nửa khe.
- **`.form-field` tự bố trí nhãn và điều khiển.** Quy tắc
  `.form-field:has(>.check,>.radio,>.switch){grid-template-columns:auto 1fr}` đẩy điều khiển sang
  cột 1, nhãn sang cột 2 — nên radio và checkbox **không cần** `.form-check`/`.form-check-label`
  hay `margin-top` tự viết. Nhãn `.form-label` trong khuân này có `margin-bottom:0`; khoảng cách
  nhãn–ô nhập do `gap:.5rem` của `.form-field` quyết định.
- **Thang spacer của 6 dài tới 12,** không dừng ở 5 như 5: `5 = 1rem`, `7 = 1.5rem`. Bài dùng
  `p-7` (đệm thẻ 24px), `gap-7` (khe radio 24px), `g-5` (khe lưới 16px), `mt-5` (16px), `me-3` (8px) —
  mỗi giá trị đều đối chiếu lại với số đo trên ảnh mẫu chứ không suy từ thói quen Bootstrap 5.
- **`novalidate` là mấu chốt để JavaScript được chạy.** Bootstrap 6 bỏ hẳn lớp `.was-validated`
  (0 lần xuất hiện) và chuyển sang `:user-invalid` / `:user-valid` cộng thuộc tính
  `data-bs-validate`. Nếu không chặn kiểm tra mặc định của trình duyệt thì cú gửi sai bị chặn ngay
  từ trước khi `submit` kịp bắn, `script.js` không bao giờ chạy.
- **Hình học đã đo trên ảnh mẫu ở viewport 1280px.** Thẻ 720×553 nằm từ x=280 đến x=1000, y=24 đến
  y=577; header cao 47px (= 8 đệm + 30 dòng chữ 20px×1.5 + 8 đệm + 1 viền); hai hàng ô nhập cao
  38px tại y=129 và y=215; radio đường kính 20px, tâm nhãn cách nhau đúng 24px; textarea 3 hàng cao
  86px tại y=373; hai nút cao 38px tại y=516, nút "Đăng ký ngay" rộng 137px, nút "Nhập lại" 91px.
- **Ảnh mẫu có viền khung nên phải trừ trước khi so điểm ảnh.** Dải ảnh mẫu vẽ một đường viền 2px
  quanh vùng nội dung, vì vậy mọi phép đo trực tiếp đều lệch đúng một lượng không đổi theo hai trục.
  Sau khi bù độ lệch đó, bản dựng khớp ảnh mẫu ở mọi đường viền ngang: 95,5↔95,0 · 122,0↔121,0 ·
  159,0↔158,0 · 185,5↔184,0 · 275,0↔274,0 · 336,5↔335,5 · 434,6↔434,0 (trục ảnh mẫu, chênh
  ≤1,5px = ≤2px CSS), chiều rộng thẻ đo lại 719px so với 720px yêu cầu, chữ header rộng 373,6px so
  với 375px. Chênh lệch điểm ảnh trung bình trên toàn trang giảm từ 5,04 xuống 2,53/kênh màu khi bù
  đúng 2px ngang và 1px dọc — phần còn lại là chữ viền mờ do hạ tỉ lệ, không phải bố cục lệch.
- **Chế độ tối.** Bootstrap đặt `color-scheme: light dark` nên nền trang, nền thẻ, ô nhập, nhãn và
  cả hộp `.alert.theme-success` tự đảo qua `light-dark()` — không phải đỡ lại. Hai ngoại lệ phải
  viết tay: `--bs-success-bg` trỏ thẳng `green-500` (chữ trắng trên nền đó chỉ đạt 2,6:1) nên hạ
  header xuống `var(--success-deep)` = `#067a41`; và mũi tên `<select>` chỉ đổi sang
  `--bs-control-select-bg-dark` khi gán
  `data-bs-theme="dark"` tường minh, trang theo hệ thống thì mũi tên đen biến mất trên nền tối.
- **Responsive — đã đo ở 420px.** Dưới 768px `.md:col-6` mất hiệu lực nên bốn trường xếp một cột,
  `.flex-wrap` đẩy radio thứ ba xuống dòng riêng, hai nút vẫn nằm cùng hàng trong khối `text-end`.
- **Tiếp cận.** `lang="vi"`, `<main>` bọc thẻ, `<form>` có `aria` cho nhóm radio
  (`role="group"` + `aria-labelledby`), mọi điều khiển đều có `<label for>`, hộp kết quả mang
  `role="alert"` để thông báo thay đổi được đọc tự động, và `:focus-visible` vẽ vòng xanh cho hai
  nút bấm.
- **Thứ tự thẻ script.** Bundle của Bootstrap nạp bằng `<script type="module">` như hướng dẫn —
  thiếu `type="module"` thì trình duyệt báo lỗi cú pháp ngay dòng `export` cuối tệp vì bundle 6 phát
  hành dạng ES module. Bài 26 chỉ dùng tiện ích CSS nên không cần nạp bundle; tệp
  `js/script.js` đặt cuối `<body>` và lấy được biểu mẫu đã dựng xong.
- **Tự chứa và không `!important`.** `css/style.css` không có lệnh `!important` nào; bài không có
  ảnh riêng nên thư mục `images/` không tồn tại — chỉ CSS/JS Bootstrap lấy từ CDN, vì vậy cùng Bài
  25 và Bài 27, đây là ba bài cần kết nối mạng ở lần mở đầu.

## Bài 27 — Trang sản phẩm du lịch với Card, Dialog & Accordion (Bootstrap 6)

![Giao diện bài 27](screenshots/ex27.png)

**Mục tiêu.** Dựng trang "Danh lam thắng cảnh" bằng **Bootstrap 6.0.0-alpha.2** với đúng ba thành phần
mà đề gọi tên: lưới ba thẻ `card` đồng chiều cao, hộp thoại chi tiết viết bằng **thẻ `<dialog>` gốc**
(Bootstrap 6 bỏ hẳn `.modal`) và accordion dựng trên **`<details>`** (bỏ hẳn `.collapse`). Không có
một dòng layout nào tự viết — tệp CSS chỉ cao tấm ảnh đầu thẻ và chọn phông chữ.

**Bố cục.** Bảng dưới là toàn bộ khung; cột phải ghi rõ tiện ích nào của Bootstrap 6 làm việc đó.

| Vùng | Selector trong đề | Cách Bootstrap 6 dựng |
| --- | --- | --- |
| Nền trang | `body.bg-1.py-9` | `.bg-1` đọc `--bs-bg-1` qua `light-dark()` → `rgb(246,247,248)`; `py-9` = 2rem |
| Tiêu đề | `h2.text-center.fg-danger.mb-7` | `.fg-danger` = `var(--bs-danger-fg)`; cỡ chữ `--bs-font-size-2xl` = 32px ở 1280px |
| Lưới thẻ | `.row.g-7` > `.col-12.sm:col-6.lg:col-4` | `.row` là flex với `gap:1.5rem`; cột đổi theo breakpoint 576 / 1024px |
| Thẻ | `.card.h-100.shadow-sm` | `.card` là flex cột, bo góc `--bs-radius-7` = 12px, viền 1px, `.shadow-sm` bóng 2 lớp |
| Ảnh đầu thẻ | `.card-img-top` | framework **chỉ** bo góc hai đỉnh — chiều cao và `object-fit` phải tự viết |
| Thân thẻ | `.card-body` | sẵn là flex cột, `gap:calc(--bs-card-spacer-y*.5)` = 10px, đệm `20px 20px` |
| Nhãn / mô tả | `h5.card-title` · `p.card-text.fg-3` | `h5` = `--bs-font-size-md` = **16px**; `.fg-3` = `gray-600` (mờ), không phải chữ nhỏ |
| Nút | `.btn-solid.theme-danger.mt-auto.w-100` | cao 38px (`--bs-btn-input-min-height`), nền lấy từ `--bs-theme-bg` của `.theme-danger` |
| Accordion | `.accordion.theme-primary#ac` | mỗi mục là `<details class="accordion-item" name="ac">` — đóng/mở do trình duyệt |
| Đầu mục | `summary.accordion-header` + `svg.accordion-icon` | đệm `1rem 1.25rem`, icon `margin-inline-start:auto`, `[open]` xoay −180° |
| Hộp thoại | `dialog.dialog#md` | `.dialog` rộng 500px, `::backdrop` tối + blur; `<dialog>` gốc tự lo nền mờ, Esc và tiêu điểm |

**Kỹ thuật.** `css/style.css` chỉ có hai quy tắc chạm tới hình dạng trang — phần còn lại là focus-ring,
giảm chuyển động và chế độ tối.

```css
/* Ràng buộc duy nhất đề bài nêu tên: ảnh đầu thẻ cao đúng 175px và cắt tràn
   thay vì bóp méo. .card-img-top của Bootstrap 6 chỉ bo góc, không định chiều cao. */
.card-img-top {
  height: 175px;
  object-fit: cover;
}

/* Mẫu dựng trên phông Verdana. Đo bằng canvas.measureText ở cỡ 16px:
   "Hang Sơn Đoòng" rộng 136px, "Hệ thống thạch nhũ kỳ ảo bên dòng sông" 333px —
   khớp vệt mực trên ảnh mẫu (131,5px và 328,1px sau khi quy đổi tỉ lệ), trong khi
   Segoe UI (phông mặc định Windows) chỉ cho 122px và 295px — hẹp hơn 11%. */
:root {
  --bs-body-font-family: Verdana, "DejaVu Sans", "Segoe UI", sans-serif;
}
```

**Tương tác.** Accordion chạy **hoàn toàn bằng HTML**; hộp thoại dùng tệp `js/script.js` nạp `defer`.

- **Accordion một mục mở** — hai `<details>` cùng `name="ac"` trong `.accordion.theme-primary#ac` nên trình duyệt tự đóng mục kia. Đã
  kiểm chứng qua DevTools Protocol: gán `.open = true` cho mục 2 → trạng thái `[false, true]`; gán lại
  mục 1 → `[true, false]`. Không có một hàm JS nào trong trang làm việc này.
- **Hộp thoại theo từng địa danh** — mỗi nút "Chi tiết" mang `data-bs-toggle="dialog"
  data-bs-target="#md"` kèm `data-title` / `data-info`. Tệp `js/script.js` nghe `show.bs.dialog`
  trên `#md`, kiểm tra `event.relatedTarget` trước khi đọc `dataset` rồi đổ vào `#mdTitle` và `#mdBody`;
  nếu `relatedTarget` là `null`, hàm thoát ngay để tránh lỗi. Đã bấm cả ba nút:
  tiêu đề lần lượt là `Hang Sơn Đoòng` · `Đồng bằng sông Cửu Long` · `Động Phong Nha`, nội dung đúng
  chuỗi mô tả của thẻ. Vì `#mdBody` là khối rỗng được điền động nên nó mang
  `aria-live="polite"`, và `<dialog>` gắn `aria-labelledby="mdTitle"` để trình đọc màn hình gọi đúng
  tên hộp khi mở — đo sau khi bấm: `dialog.getAttribute('aria-labelledby') === "mdTitle"`,
  `mdBody.getAttribute('aria-live') === "polite"`, `dialog.open === true`.
- **Ba đường đóng đều hoạt động** — nút × `.btn-close`, nút "Đóng" ở footer (cùng
  `data-bs-dismiss="dialog"`) và phím `Esc`; sau mỗi lần đóng `dialog.open === false`.
- **Nền mờ không cần viết** — thẻ `<dialog>` gốc tự vẽ `::backdrop`; Bootstrap 6 chỉ thêm màu và
  `backdrop-filter` cho `.dialog`.

**Chi tiết xử lý.**

![Kết quả bài 27 — Card, Dialog & Accordion](screenshots/ex27.png)

- **Gần hết class quen thuộc của Bootstrap 5 đã đổi tên — kiểm tra trên tệp CSS thật nạp từ CDN
  (418.457 byte):** `.btn-danger`, `.text-muted`, `.col-sm-6`, `.modal` đều xuất hiện **0 lần**. Ở 6
  phải viết `.btn-solid.theme-danger`, `.fg-3`, `sm:col-6` và thẻ `dialog.dialog`. Chép nguyên văn
  bộ class cũ thì nút mất màu, chữ mô tả vẫn đen và lưới không chia cột.
- **Tên lớp breakpoint dùng dấu hai chiều thẳng.** `sm:col-6` chứ không phải `col-sm-6`; trong tệp CSS
  đã nén, dấu hai chiều bị escape nên chuỗi tìm được là `.sm\:col-6` — vì vậy
  `grep '.sm:col-6'` trả 0 kết quả dù class có tồn tại. Đã xác nhận cả `.sm\:col-6` và `.lg\:col-4`.
- **Bundle của Bootstrap 6 là ES module và không gán biến toàn cục.** Đo trên trang đã nạp
  `bootstrap.bundle.min.js`: `typeof window.bootstrap === "undefined"`. Thiếu `type="module"` thì
  trình duyệt báo lỗi cú pháp ngay dòng `export` cuối tệp. Hệ quả: không thể gọi API bằng JS, mọi thứ
  phải đi qua thuộc tính `data-bs-*` và các sự kiện `show.bs.dialog` / `hide.bs.dialog`.
- **`event.relatedTarget` của `show.bs.dialog` chính là nút vừa bấm** — đây là chỗ duy nhất để nhét dữ
  liệu theo từng thẻ vào hộp thoại dùng chung, và là lý do script chỉ cần lắng nghe chứ không cần tự
  mở hộp. Giá trị này có thể là `null`; `js/script.js` kiểm tra và thoát trước khi truy cập `dataset`.
- **Logic đã tách khỏi `index.html`.** `js/script.js` là script cổ điển nạp bằng `defer`, chạy sau khi
  DOM dựng xong và đúng sau bundle Bootstrap ES module. Không dùng `type="module"` cho tệp cục bộ để
  trang vẫn mở được bằng chuột kép đúp qua `file://` mà không gặp giới hạn CORS của module cục bộ.
- **`.card` ở Bootstrap 6 không còn `margin-bottom`.** Quy tắc `margin-bottom:.75rem` chỉ áp cho
  `.card-group>.card`. Nhờ thế `.mt-7` trên accordion là khoảng cách duy nhất giữa hai khối: đo trên
  ảnh mẫu đúng 24,0px, khớp với `1.5rem`.
- **Phải xoá `margin-bottom` của đoạn mô tả.** `.card-body` đã là flex cột có `gap:10px`; nếu giữ
  `margin-bottom:1rem` của `<p>` thì thẻ cao thêm 16px (358px so với 344,5px của ảnh mẫu) và nút bị
  đẩy sát mép dưới.
- **Thang spacer của 6 dài tới 12,** không dừng ở 5 như 5: `3 = .5rem`, `5 = 1rem`, `6 = 1.25rem`,
  `7 = 1.5rem`, `9 = 2rem`, `12 = 3rem`. Bài dùng `g-7` (khe lưới 24px), `mt-7` (accordion 24px),
  `mb-7` (tiêu đề 24px) và `py-9` (đệm trang 32px).
- **Hình học đã đo trên ảnh mẫu ở viewport 1280px.** Ảnh mẫu là bản chụp trang 1280px thu về 905px
  nên mọi số đo phải nhân ngược 1280/905. Sau khi quy đổi, lưới nội dung rộng 1176px (`.container`
  1200px trừ 12px đệm hai bên), mỗi thẻ 376px (= `lg:col-4`), khe 24px (= `g-7`), ảnh 175px, nút
  334×38px (= 376 − 2×20 đệm thân thẻ), hai dòng mô tả cách nhau 24px (= 16px × 1,5). Tất cả đều là
  số đo gốc của Bootstrap 6 nên bài không cần một quy tắc bố cục tự viết nào.
- **Ảnh khai báo đúng số đo nội tại, không phải số đo ước lệ.** Ba thẻ từng mang
  `width="640" height="480"` — một cặp tỷ lệ 4:3 generic không trùng tệp nào. Đã đọc khối IHDR của
  chính ba nhị phân để lấy số thật (`336×177`, `342×182`, `343×190`) rồi ghi lại kèm
  `decoding="async"` và `loading="lazy"`. `Runtime.evaluate` xác nhận `width/height === naturalWidth/naturalHeight` trên
  cả ba thẻ. `.card-img-top{height:175px;object-fit:cover}` vẫn khoá chiều cao nên ảnh không méo và
  bố cục giữ nguyên — chỉ khác là trình duyệt giờ tính được tỷ lệ hộp ảnh trước khi tải tệp và hoãn
  tải các ảnh ngoài vùng nhìn thấy.
- **Bảng màu riêng trong `:root`.** `--brand-primary` và `--danger-deep` khai báo một lần ở `:root`;
  vòng `:focus-visible` và media query tối đọc `var(...)` thay vì hex viết thẳng. Render trước/sau
  khi đổi khớp nhau tuyệt đối (0 điểm ảnh khác ở cả chế độ sáng và tối).
- **Chỉ hai mốc dọc phải chỉnh theo ảnh mẫu:** `py-9` trên `<body>` và `mb-7` trên `h2` đưa mép trên
  thẻ đầu tiên xuống 92,8px CSS (ảnh mẫu: 92,8px) và đáy accordion tới 632,5px (ảnh mẫu: 634,3px).
- **Cổng điểm ảnh.** So bản dựng thu nhỏ về đúng khổ ảnh mẫu: phần chênh trên 24/255 chỉ chiếm 7,2%
  số điểm ảnh ở vùng không có ảnh chụp, và tập trung trọn trên các đường viền ngang — lệch ≤1,5px CSS
  (≤1px trên ảnh mẫu), còn lại do chữ viền mờ khi thu tỉ lệ. Màu phẳng khớp tuyệt đối: nút
  `rgb(230,40,69)`, nền mục accordion đang mở `rgb(201,234,255)`, nền trang `rgb(246,247,248)`.
- **Responsive — đã đo ở 400px, 700px và 1280px:** số cột thực tế lần lượt **1 / 2 / 3**, đúng cam kết
  "một cột trên điện thoại, hai cột từ `sm` 576px, ba cột từ `lg` 1024px".
- **Chế độ tối.** Nền trang, thẻ, accordion, thân hộp thoại và chữ `.fg-3` tự đảo qua `light-dark()`;
  chỉ một ngoại lệ phải viết tay — hạ nền nút danger xuống `var(--danger-deep)` = `#b0204a` vì
  `--bs-danger-bg` trỏ thẳng `red-500` (`oklch(60% .22 20)`) khiến chữ trắng chỉ đạt xấp xỉ 4:1.
- **Tiếp cận.** `lang="vi"`, `<h1 class="visually-hidden">` ngoài `h2` nhìn thấy, `<main>` bọc nội
  dung, `alt` cho ba tấm ảnh, `aria-hidden="true"` trên icon accordion, `aria-label="Đóng"` cho nút ×,
  `:focus-visible` vẽ vòng xanh cho nút và `summary`, `prefers-reduced-motion` tắt xoay icon và hiệu
  ứng mở `::details-content`.
- **Ảnh dùng lại — và một lỗi chính tả trong đề.** Ba tấm ảnh chép nguyên byte từ `ex11/images/`. Đề
  ghi `images/5-nekong.jpg` nhưng repo không có tệp nào tên vậy; ảnh tương ứng trong bộ kỳ quan là
  `5-mekong.jpg` (chợ nổi miền Tây) và ảnh mẫu cũng hiển thị đúng bức đó, nên bài giữ tên
  `5-mekong.jpg` theo quy ước đặt tên chữ thường, nối bằng dấu gạch ngang.
- **Tự chứa và không `!important`.** `css/style.css` không có lệnh `!important` nào. Danh mục nộp gồm
  bốn mục: `ex27/index.html`, `ex27/css/style.css`, `ex27/js/script.js` và `ex27/images/`. Cùng Bài 25
  và Bài 26, đây là bài cần kết nối mạng ở lần mở đầu để tải CDN.

## Bài 28 — Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

![Bài 28 — desktop, sáng](screenshots/ex28.png)
![Bài 28 — desktop, tối](screenshots/ex28-dark.png)
![Bài 28 — mobile, sáng](screenshots/ex28-mobile.png)
![Bài 28 — mobile, tối](screenshots/ex28-mobile-dark.png)

**Mục tiêu.** Trang giới thiệu hành trình du lịch dựng bằng **Bootstrap 6.0.0-alpha.2** nạp qua CDN,
với đúng hai thành phần đề gọi tên: **Carousel** (bản 6 dựng trên CSS `scroll-snap`, không còn
`transform`) và **Nav Pills / Tab Content**. Điểm đáng chú ý nhất của bài là **không có một dòng
JavaScript tự viết nào**: cả bộ trình chiếu lẫn bộ tab chạy trọn bằng thuộc tính `data-bs-*`, nên
danh sách tệp nộp chỉ có `index.html`, `css/style.css` và `images/`.

**Bố cục.** Toàn bộ khung trang do tiện ích của Bootstrap 6 dựng; cột phải ghi cơ chế thật sự nằm
sau mỗi lớp.

| Vùng | Selector trong đề | Cách Bootstrap 6 dựng |
| --- | --- | --- |
| Nền trang | `body.bg-1.py-9` | `.bg-1` đọc `--bs-bg-1` qua `light-dark()` → `rgb(246,247,248)`; `py-9` = 2rem = 32px |
| Khổ trang và semantics | `div.container > header + main` | `div.container` giới hạn 900px, bọc cả tiêu đề và nội dung; `main` chứa hai `section`, còn `footer.container` nằm ngoài |
| Tiêu đề | `header > h1.text-center.fg-primary.fw-bold` | `.fg-primary` = `var(--bs-primary-fg)` = `rgb(0,106,201)`; `h1` = `--bs-font-size-3xl` = 40px ở 1280px |
| Xoay vòng | `#trinh.carousel.carousel-overlay.slide` | `.carousel` là flex cột **đã có sẵn** `position:relative`; `.carousel-overlay` đổi màu chỉ mục sang `light-dark(white, black)` |
| Dải ảnh | `.carousel-inner` | flex + `scroll-snap-type:x mandatory`, `overscroll-behavior-x:contain`, `scrollbar-width:none` — hết thời `transform:translate3d` |
| Từng slide | `.carousel-item.position-relative` | `flex:0 0 calc((100% − (items−1)×gap)/items)` = 100% vì `--bs-carousel-items:1`; `scroll-snap-align:start` |
| Ảnh | `img.d-block.w-100` | framework **không** định chiều cao ảnh → `height:360px; object-fit:cover` viết tay |
| Hộp chú thích | `.position-absolute.bottom-0.start-50.translate-middle-x.mb-12` | `bottom:0` cộng `margin-block-end:3rem` ⇒ mép dưới hộp cao đúng 48px so với đáy ảnh |
| Nền hộp | `.bg-black.bg-opacity-50.fg-white.rounded.px-7.py-3` | `.bg-opacity-50` = `color-mix(in oklch, var(--bs-bg) 50%, transparent)`; `px-7` = 24px, `py-3` = 8px |
| Hàng điều khiển | `.carousel-overlay-controls` | `position:absolute; inset-block-end:1rem; inset-inline:1rem; justify-content:space-between` — nút và chỉ mục tự trải đều |
| Nút trượt | `.btn-icon.btn-subtle.theme-secondary` + `.carousel-icon-prev/next` | icon 16px vẽ bằng `mask-image` từ SVG nhúng trong `--bs-carousel-control-prev/next-icon` |
| Chỉ mục | `.carousel-indicators [data-bs-target]` | mỗi ô 12×12, `border:1px solid var(--bs-carousel-indicator-bg)`, `background-color:#0000`; `.active` rộng `calc(.75rem×2.5)` = 30px |
| Thanh pill | `ul.nav.nav-pills.mx-auto` trong `.d-flex.mt-9` | `.nav-pills` là `inline-flex`, `mx-auto` căn giữa trong hàng flex; đệm `.25rem`, bo góc `3rem`, mỗi `.nav-link` cao 38px |
| Nút tab | `button.nav-link[data-bs-toggle="tab"]` | nền lúc chọn lấy từ `--bs-nav-pills-link-active-bg` = `--bs-primary-bg` = `rgb(0,135,253)` |
| Khung nội dung | `.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` | `.tab-content>.tab-pane{display:none}` và `.tab-pane.active{display:block}` — cao 74px vì `p-7` (24px) + một dòng chữ 24px + 2px viền |

**Kỹ thuật.** `css/style.css` chỉ có bốn quy tắc chạm tới hình dạng trang; ba khối còn lại là
focus-ring, giảm chuyển động và chế độ tối.

```css
/* 1. Đề nêu rõ .container gợi ý max-width 900px — Bootstrap 6 chỉ giới hạn theo breakpoint. */
.container {
  max-width: 900px;
}

/* 2. Ảnh cao đúng 360px và cắt tràn. .carousel-item của v6 chỉ định BỀ RỘNG theo scroll-snap,
      tuyệt đối không định chiều cao ảnh. */
.carousel-item img {
  height: 360px;
  object-fit: cover;
}

/* 3. Đo trên ảnh mẫu: khoảng giữa tiêu đề và carousel là 24px, trong khi margin-bottom mặc
      định của heading chỉ 6px. */
h1 {
  margin-block-end: 1.5rem;
}

/* 4. Phông chữ dùng chung cả repo (giống các bài trước), cộng ba biến màu riêng
      của bài để media query tối và vòng focus đọc qua biến. */
:root {
  --bs-body-font-family: Verdana, "DejaVu Sans", "Segoe UI", sans-serif;
  --brand-primary: rgb(0 135 254);
  --overlay-dark: color-mix(in oklch, rgb(0 0 0) 68%, transparent);
  --border-translucent: rgb(255 255 255 / 0.2);
}
```

**Tương tác.** Đã kiểm chứng từng tương tác bằng DevTools Protocol trên trang thật — **không có hàm JS nào
trong trang tham gia vào bất kỳ bước nào.**

- **Tự chạy** — `data-bs-autoplay="true"` là điều kiện duy nhất. Đo `scrollLeft` của `.carousel-inner`
  theo thời gian: 2s → `0`, 8s → `876`, 13.5s → `1752`, đúng nhịp `interval:5000`; lớp
  `.carousel-playing` bật suốt quá trình và trạng thái chỉ mục lần lượt
  `[true,false,false] → [false,true,false] → [false,false,true]`.
- **Nút Trước / Tiếp** — `data-bs-slide="prev"|"next"`. Cấu hình mặc định `ends:"loop"` nên bấm Tiếp ở
  ảnh 3 quay về ảnh 1 và bấm Trước ở ảnh 1 nhảy thẳng ra ảnh 3; cả hai chiều đều đã bấm thật.
- **Chỉ mục** — `data-bs-slide-to="0|1|2"`; bấm ô thứ nhất từ ảnh 3 đưa `scrollLeft` về `0`.
- **Bàn phím** — phát `keydown` `ArrowRight` trên `#trinh` làm đổi slide (`keyboard:true` mặc định).
- **Chuyển tab** — `data-bs-toggle="tab"` + `data-bs-target="#t2"`: sau khi bấm, `#t2` chuyển sang
  `display:block` trong khi `#t1` về `none`, `aria-selected` đổi thành `['false','true','false']`, và
  framework tự bơm `role="tablist"` cho `.nav`, `role="tabpanel"` cho pane. Bấm đủ ba nút rồi quay lại
  nút đầu — cả ba lần đều đúng.
- **Không cần `.fade`** — đề ghi "tab-pane: #t1 có sẵn .show.active . fade để hiệu ứng mờ không cần
  lớp bổ sung" và điều đó đúng: `.tab-content>.tab-pane` mang sẵn `--bs-tab-pane-transition-*` kèm
  `@starting-style{…:not(.tab-pane-instant).active{opacity:0}}`, nên pane mới hiện tự mờ vào.

**Chi tiết xử lý.**

- **Carousel của Bootstrap 6 là cuộn, không phải Trượt — kiểm tra trên tệp CSS thật nạp từ CDN
  (418.457 byte).** `.carousel-inner` dùng `display:flex` + `scroll-snap-type:x mandatory`; mỗi
  `.carousel-item` khai báo `scroll-snap-align:start` và `scroll-snap-stop:always`. Hệ quả: các lớp
  `.carousel-item-next`, `.carousel-item-prev`, `.active` theo kiểu v5 và dòng `transform:translate3d`
  **biến mất**; index đang hiển thị do một `IntersectionObserver` (ngưỡng `0/.25/.5/.75/1`, dung sai
  `0.05`) suy ra từ vị trí cuộn chứ không từ class.
- **`.slide` và `.carousel-caption` không còn tồn tại** — đếm được **0 lần** trong tệp CSS đã nén.
  Bài vẫn ghi `.slide` vì đề liệt kê đúng chuỗi class `carousel carousel-overlay slide`; lớp này
  không còn tác dụng, và hiệu ứng mờ nay thuộc về `.carousel-fade`.
- **`data-bs-ride="carousel"` đã bị thay.** Bundle v6 chỉ tự khởi tạo trong sự kiện
  `load.bs.carousel.data-api` và bộ chọn là `[data-bs-autoplay="true"]` — đúng như ghi chú của đề.
  Thuộc tính này cũng đồng thời là cờ bật `cycle()`.
- **`.carousel` có `position:relative` nhưng `.carousel-item` thì không.** Quy tắc của item chỉ gồm
  `flex`, `scroll-snap-*` và `min-width`, nên hộp chú thích `bottom-0` chỉ neo vào đúng slide nếu thêm
  `.position-relative` — chi tiết đề đã nêu và là chỗ dễ quên nhất.
- **Chỉ mục đang chạy không còn là đĩa đặc.** `Default` của Carousel v6 là
  `{autoplay:false, ends:"loop", interval:5000, keyboard:true, pause:"hover"}` và khi `.carousel-playing`
  bật thì `.carousel-indicators .active` bị `background-color:#0000; overflow:hidden`, phần "đang chạy"
  do một `::after` dài dần trong `--bs-carousel-interval` (5s) vẽ. Đó là lý do ô đầu tiên trên ảnh mẫu
  trông như chiếc nhẫn rỗng có vạch tiến trình.
- **Thanh pill vô hình trên ảnh mẫu là chuyện bình thường.** `.nav-pills` tô
  `background-color:var(--bs-bg-1)` — trùng hẳn nền trang — nên chỉ viên đang chọn hiện màu xanh;
  không cần viết thêm quy tắc nào.
- **Bộ tab bắt buộc phải có khung chứa.** `SELECTOR_TAB_PANEL = '.list-group, .nav, [role="tablist"]'`;
  thiếu một trong ba thì constructor ném `TypeError` ngay. Lúc nạp, chỉ phần tử
  `.active[data-bs-toggle="tab"]` được khởi tạo, những nút còn lại đi qua handler
  `click.bs.tab.data-api` — vì vậy `#t1` phải có sẵn `.active` và `.show`.
- **Thang spacer của 6 (đo từ tệp CSS):** `3 = .5rem`, `4 = .75rem`, `5 = 1rem`, `6 = 1.25rem`,
  `7 = 1.5rem`, `9 = 2rem`, `12 = 3rem`. Bài dùng `py-9` (32px đệm trang), `mt-9` (32px giữa carousel và
  pill), `mt-5` (16px giữa pill và thẻ), `p-7`/`px-7` (24px), `py-3` (8px) và `mb-12` (48px cho hộp
  chú thích).
- **HÌNH HỌC ĐÃ ĐO TRÊN ẢNH MẪU Ở VIEWPORT 1280px.** Ảnh mẫu là bản chụp trang 1280px thu về 813px
  nên mọi số đo phải nhân ngược 1280/813. Sau khi quy đổi: dải ảnh **876×360px** (mép trái 202px), nút
  trượt **38×38px** cách đáy và hai bên **16px**, hộp chú thích **275,7×65,2px** nằm cao **48px** so với
  đáy ảnh, viên pill đang chọn **103×38px**, thẻ nội dung **876×74px**. Dải này khớp tới từng pixel chỉ
  với hai ràng buộc đề nêu (container 900px, ảnh 360px) cộng `py-9`/`mt-9`/`mt-5`/`mb-12`; duy nhất
  khoảng dưới tiêu đề phải viết thêm `1.5rem`.
- **Cổng điểm ảnh.** So bản dựng thu nhỏ về đúng khổ ảnh mẫu: phần chênh trên 24/255 chỉ còn **2,82%**
  số điểm ảnh nằm ngoài dải ảnh chụp, và nằm trọn trên nét chữ — lệch ≤1px trên ảnh mẫu (≤1,6px CSS),
  tức giới hạn lượng tử hoá của chính tấm ảnh mẫu đã thu tỉ lệ. Màu phẳng khớp tuyệt đối: nền trang
  `rgb(246,247,248)`, chữ tiêu đề `rgb(0,106,201)`, pill đang chọn `rgb(0,135,253)`, thân thẻ
  `rgb(255,255,255)`.
- **Vì sao dải ảnh bị loại khỏi cổng.** Bức `1-vinh-ha-long.jpg` của repo (bãi cát chiếm nửa dưới
  khung, đúng tệp mà đề và các bài 11/14/23/25 đã dùng) khác với bức hiển thị trong ảnh mẫu (chân trời
  sát đáy khung, nhiều trời hơn). `object-fit:cover` trên khung 876×360 cắt hai bức ra hai nội dung
  khác nhau nên không thể so màu từng pixel; cổng loại nguyên dải 126→688 × 64→298px của ảnh mẫu và
  chỉ giữ khung hai nút trượt để đo.
- **Responsive — đã đo ở 400px, 700px và 1280px:** bề rộng carousel lần lượt **376 / 676 / 876px**,
  tức luôn tràn hết khổ cột (12px đệm hai bên) và chỉ dừng ở 876px khi `max-width:900px` có tác dụng.
- **Bảng màu riêng trong `:root` và ảnh có `decoding`.** Ba giá trị trước đây viết thẳng trong
  `@media (prefers-color-scheme: dark)` — `color-mix(in oklch, var(--bs-black) 68%, transparent)`,
  `rgb(255 255 255 / 0.2)` và hex dự phòng `#0d6efd` của vòng focus — nay là
  `--overlay-dark`, `--border-translucent`, `--brand-primary`; `getComputedStyle(document.documentElement)`
  đọc lại đúng `color-mix(in oklch, rgb(0 0 0) 68%, transparent)`. Ba `<img>` của dải ảnh đã có
  `width`/`height` nội tại từ trước; đợt này giữ nguyên các số đo, bổ sung `decoding="async"` và
  `loading="lazy"` cho hai ảnh sau (ảnh đầu tải ngay). Render desktop giữ nguyên ngoài footer mới;
  thay đổi ở mobile là đúng yêu cầu đưa tiêu đề vào khổ container chung.
- **Chế độ tối.** `--bs-bg-1`, `--bs-bg-body` và màu chữ tự đảo qua `light-dark()`; đo được
  `body` = `oklch(0.18 0.006 245)`, `.tab-content` = `oklch(0.144 0.0048 245)`. Hai chỗ phải viết tay:
  hạ `--bs-carousel-indicator-bg` xuống nền sáng cho nhìn thấy trên ảnh tối, và nâng hộp chú thích từ
  50% lên 68% đen vì trên nền ảnh đêm, 50% gần như vô hình.
- **Tiếp cận.** `lang="vi"`, một `h1` duy nhất làm tên trang, `alt` cho ba tấm ảnh, `aria-label="Ảnh n"`
  cho ba chỉ mục, `aria-current="true"` trên chỉ mục đang bật, `.visually-hidden` cho chữ "Trước"/"Tiếp"
  của nút trượt, `:focus-visible` vẽ vòng xanh cho nút, chỉ mục và `.nav-link`,
  `prefers-reduced-motion` tắt `scroll-behavior:smooth` của dải ảnh và mọi `transition`.
- **Cấu trúc ngữ nghĩa và khổ chung.** `div.container` bọc `header`, `main` và hai `section`: carousel
  có `aria-label="Trình chiếu ảnh điểm đến"`, khối tab có `aria-label="Thông tin hành trình"`;
  `footer.container` đóng vai trò chân trang. Nhờ tiêu đề cùng nằm trong container 900px, mobile
  nhận đúng đệm ngang 12px và không tràn ngang (`scrollWidth == 375` ở khổ 375px).
- **Bỏ `justify-content-center` không tồn tại.** Tệp Bootstrap 6.0.0-alpha.2 không định nghĩa tiện
  ích này. Hàng tab giữ `.d-flex.mt-9`, còn `ul.nav.nav-pills` thêm `mx-auto` để tự căn giữa.
- **Ảnh ngoài màn đầu vẫn giữ kích thước nội tại.** Ảnh carousel đầu giữ tải ngay; hai ảnh sau thêm
  `loading="lazy"`, đồng thời giữ `width`/`height` thật và `decoding="async"`. Không thêm JavaScript
  riêng: carousel và tab vẫn do data-api của Bootstrap xử lý.
- **Bốn ảnh chứng minh desktop/mobile và sáng/tối.** `screenshots/ex28.png`,
  `screenshots/ex28-dark.png`, `screenshots/ex28-mobile.png` và `screenshots/ex28-mobile-dark.png`
  được nhúng trực tiếp trong mục này, không chỉ nằm trong bộ sưu tập ảnh cuối README.
- **Tự chứa và không `!important`.** `css/style.css` không có lệnh `!important` nào. Cùng Bài 25, Bài 26
  và Bài 27, đây là bài cần kết nối mạng ở lần mở đầu để tải CDN.

## Bài 29 — Bảng kết quả học tập & Phân trang (Bootstrap 6)

![Giao diện bài 29](screenshots/ex29.png)

**Mục tiêu.** Trang tra cứu kết quả học tập dựng bằng **Bootstrap 6.0.0-alpha.2** nạp qua CDN, với đúng
ba thành phần đề gọi tên: **bảng dữ liệu** (`table table-striped table-hover align-middle` đặt trong
khung `table-responsive`), **huy hiệu trạng thái** (`badge theme-success` / `theme-warning`) và **thanh
phân trang** (`pagination` gồm năm ô `page-item`). Đây là bài framework đầu tiên có JavaScript tự viết —
tệp `js/script.js` nạp bằng `defer` — nhưng script chỉ làm đúng việc chuyển trang; mọi
đường kẻ, màu nền, hover, bo góc và chiều cao ô đều do framework dựng, không một quy tắc hình học nào
phải viết tay.

**Bố cục.** Trang có `h1.visually-hidden` làm tên trang, rồi một khối `main.container` chứa thẻ `card`;
trong thẻ, `header` chứa tiêu đề và học kỳ, còn `section` chứa bảng và thanh phân trang.

| Vùng | Selector trong đề | Cách Bootstrap 6 dựng |
| --- | --- | --- |
| Nền trang | `body.bg-1.py-8` | `.bg-1` đọc `--bs-bg-1` qua `light-dark()` → `rgb(246,247,248)`; `py-8` = 1.75rem = 28px |
| Khổ trang | `main.container` | `max-width` theo breakpoint: **960px** từ 992px tới 1199px, 1140px từ 1200px; đệm hai bên 12px |
| Thẻ | `div.card.shadow-sm` | `.card` bo góc `--bs-radius-4`, nền `--bs-bg-body`; `.shadow-sm` = `0 .125rem .25rem` màu bóng đổ |
| Đệm trong thẻ | `div.card-body.p-7` | `.card-body` là **flex cột** có `gap:calc(--bs-card-spacer-y*.5)` = 10px; `p-7` = 24px |
| Hàng tiêu đề | `header.d-flex.justify-content-between.align-items-center.mb-5` | `mb-5` = 1rem; cộng gap 10px của `.card-body` ⇒ bảng cách tiêu đề 26px |
| Đề mục | `h4.fw-bold.mb-0` | `h4` = `--bs-font-size-lg` = `clamp(1.125rem,1rem+.625vw,1.25rem)` = **20px** khi viewport ≥640px |
| Huy hiệu học kỳ | `span.badge.badge-lg.theme-primary` | `.badge` là `inline-flex`, `min-height:1.375rem`, `border-radius:var(--bs-radius-7)`; `.badge-lg` nâng đệm lên `1rem/.5rem` → **140×30px** |
| Khung cuộn | `div#bang-ket-qua.table-responsive` | `overflow-x:auto; -webkit-overflow-scrolling:touch; container-type:inline-size` — chính là lý do đề gọi nó là container query |
| Bảng | `table.table.table-striped.table-hover.align-middle` | `.table` tự đặt `width:100%`, `margin-bottom:var(--bs-spacer)` = 16px, màu kẻ lấy từ `--bs-theme-border` |
| Ô bảng | `th`, `td` (không class) | `.table>:not(caption)>*>*` cho `padding:.5rem .5rem`, `border-block-end-width:1px` và `box-shadow:inset 0 0 0 9999px` để tô màu trạng thái |
| Đầu bảng | `thead[data-bs-theme="dark"]` | `[data-bs-theme=dark]{color-scheme:dark}` làm mọi `light-dark()` trong nhánh đảo ngược → nền `rgb(8,10,12)`, chữ sáng |
| Dòng so le | `.table-striped>tbody>tr:nth-of-type(odd)>*` | `--bs-table-bg-type:color-mix(in srgb,var(--bs-theme-fg,var(--bs-table-color)) 5%,transparent)` → `rgb(243,243,243)` |
| Rê chuột | `.table-hover>tbody>tr:hover>*` | cùng cơ chế nhưng `--bs-table-hover-bg-factor:7.5%` |
| Trạng thái | `span.badge.theme-success` / `.theme-warning` | `.theme-*` đặt `--bs-theme-bg` + `--bs-theme-contrast`; `.badge` đọc hai biến đó nên chữ tự đủ tương phản |
| Khung phân trang | `nav.d-flex[aria-label] > ul.pagination.mx-auto.mb-0` | `nav.d-flex` tạo hàng flex; `.pagination` co theo nội dung và `mx-auto` căn giữa thay tiện ích không tồn tại `justify-content-center` |
| Ô phân trang | `li.page-item > a.page-link` | cao `--bs-pagination-min-height:2.375rem` = **38px**, đệm `0.75rem/.375rem`, bo góc `.5rem`; ô liền nhau nhờ `margin-inline-start:calc(-1*var(--bs-pagination-border-width))` |
| Ô đang chọn | `.page-item.active > .page-link` | `.page-link.active,.active>.page-link{background-color:var(--bs-theme-bg,var(--bs-primary-bg))}` → `rgb(0,135,254)` |
| Ô khuyết | `.page-item.disabled > .page-link` | `pointer-events:none`, chữ `--bs-fg-3`, nền `--bs-bg-2` = `rgb(241,242,243)` |

**Kỹ thuật.** `css/style.css` không có một quy tắc hình học nào; bốn khối dưới đây lo phông chữ, vòng
tiêu điểm, giảm hiệu ứng và chế độ tối.

```css
/* 1. Phông chữ dùng chung cả repo + biến màu riêng để vòng tiêu điểm
      không phải hex Bootstrap 5 viết thẳng. */
:root {
  --bs-body-font-family: Verdana, "DejaVu Sans", "Segoe UI", sans-serif;
  --brand-primary: rgb(0 135 254);
}

/* 2. .page-link đã có sẵn vòng tiêu điểm; riêng huy hiệu học kỳ là span trần. */
:where(.page-link, .badge-lg):focus-visible {
  outline: 2px solid var(--bs-primary-bg, var(--brand-primary));
  outline-offset: 2px;
}

/* 3. .page-link có transition màu, .table-hover đổi nền ngay khi rê chuột. */
@media (prefers-reduced-motion: reduce) {
  .page-link,
  .table-striped > tbody > tr > *,
  .table-hover > tbody > tr:hover > * {
    transition: none;
  }
}

/* 4. Chế độ tối: thead mang data-bs-theme="dark" nên nền của nó trùng nền .card. */
@media (prefers-color-scheme: dark) {
  thead[data-bs-theme="dark"] th {
    --bs-table-bg: var(--bs-bg-3);
  }
}
```

**Tương tác.** Đã bấm thật từng nút bằng DevTools Protocol trên trang thật và đọc lại lớp + thuộc tính
ARIA sau mỗi lần bấm:

- **Trạng thái khởi đầu** — `Trước[disabled, aria-disabled=true, tabindex=-1]`,
  `1[active, aria-current=page]`, `2`, `3`, `Sau[đủ điều kiện bấm]`.
- **Bấm số trang** — bấm `2`: ô 2 nhận `.active` + `aria-current="page"`, ô 1 trả `aria-current` về
  `null`, đồng thời `Trước` bật lại (`aria-disabled=false`, `tabindex` bị gỡ). Bấm `3` rồi `1` cho kết quả
  tương tự.
- **Bấm Trước / Sau** — từ trang 2, `next` đưa sang 3 và tự tắt `Sau`; ở trang 1, `prev` không đi lùi quá
  `1` vì hàm kẹp `Math.max(1, …)` / `Math.min(tong, …)`. Đã bấm `next` hai lần liên tiếp: lần thứ hai đứng
  yên ở trang 3, đúng hành trình mong muốn.
- **Ô khuyết không nhận chuột** — `.page-link.disabled` có `pointer-events:none` và `tabindex="-1"` nên vừa
  không bấm được vừa bị bước qua khi Tab.
- **Bảng cuộn về đầu khi đổi trang** — khối script đặt lại `scrollTop` của `.table-responsive`.
- **Năm ô phân trang không còn là `href="#"`.** Trước đây cả năm cùng trỏ `#` nên nếu tắt JavaScript
  thì mỗi cú bấm nhảy về đầu trang. Nay chúng mang `href="#bang-ket-qua"` — neo đặt trên chính
  `.table-responsive` — nên bản không JS cuộn tới bảng, còn bản có JS thì `e.preventDefault()` vẫn chặn
  navigation như cũ. Đo sau khi bấm trang 2: `location.hash` rỗng, `href === "#bang-ket-qua"`, và
  `.active` rơi đúng ô thứ hai.
- **Rê chuột sáng dòng** — phát `Input.dispatchMouseEvent` vào giữa dòng 3: nền dòng đổi
  `rgb(243,243,243)` → `rgb(238,238,238)` đúng 7.5% `--bs-fg-1`, trong khi dòng 2 bên cạnh giữ nguyên.

**Chi tiết xử lý.**

- **`table-dark` và `text-bg-*` không còn tồn tại ở Bootstrap 6 — kiểm tra trên tệp CSS thật nạp từ CDN
  (418.457 byte).** Đếm được **0 lần** cho cả hai. Cách duy nhất đảo bảng màu đầu bảng là
  `data-bs-theme="dark"`, và cơ chế của nó là `color-scheme:dark`: mọi token `light-dark()` trong nhánh
  `<thead>` tự lật, không cần lớp nào khác.
- **`.table` của v6 không có `min-width`.** Vì thế bảng không tự "giãn ra" trên màn hẹp; việc xếp chồng
  là trách nhiệm của lớp riêng `.table-stacked` (và `sm:` … `2xl:`) vốn hoạt động trong
  `@container (width < 576px)`. Bài này theo đúng đề nên chỉ dùng `table-responsive`: khung cuộn
  `overflow-x:auto` và bảng giữ nguyên 6 cột.
- **`container-type:inline-size` trên `.table-responsive` là thật.** Đây là lý do đề gọi khung cuộn là
  "container query": chính phần tử này khai báo ngữ cảnh truy vấn cho các lớp `*:table-stacked`.
- **`list-style-type:""` chứ không phải `none`.** Bootstrap 6 xoá dấu đầu dòng của `.pagination` bằng
  chuỗi rỗng — chi tiết nhỏ nhưng khác v5.
- **Vì sao các ô phân trang dính liền.** `.pagination` không có `gap`; v6 ghép ô bằng
  `.page-item:not(:first-child) .page-link{margin-inline-start:calc(-1*var(--bs-pagination-border-width))}`,
  nên hai đường kẻ kề nhau chồng thành một nét 1px.
- **Huy hiệu làm nở dòng — và cách sửa.** Dòng bảng cao `8 + 24 + 8 + 1 = 41px`. Nhưng `.badge` là
  `inline-flex` cao 22px căn theo đường đáy chữ, nên nó đẩy dòng chữ 24px lên **25,8px** và mỗi dòng bảng
  thành **42px** — lệch 1px/dòng so với ảnh mẫu, tích tụ thành 5px ở dòng cuối. Thêm tiện ích
  `.align-text-top` vào năm huy hiệu trạng thái (lớp có sẵn trong v6: `.align-text-top{vertical-align:text-top}`)
  đưa dòng về đúng 41px mà không phải viết quy tắc CSS nào.
- **HÌNH HỌC ĐÃ ĐO TRÊN ẢNH MẪU.** Ảnh mẫu 892×392px là bản chụp trang ở viewport **1115px** thu còn
  0,80 lần — ba mốc độc lập cùng cho một hệ số: huy hiệu học kỳ 140px → 112px, chiều rộng chữ đề mục
  237,8px → 190px, nhịp dòng bảng 41px → 32,8px. Sau khi quy ngược: thẻ `card` **936×421px**, đệm trong thẻ
  **24px**, hàng tiêu đề cao **30px**, đầu bảng **40,5px**, năm dòng thân **41px**, bảng **886px**
  (= 960 − 2×12 đệm container − 2×1 viền thẻ − 2×24 đệm trong), thanh phân trang **231×38px** với năm ô rộng **69,7 / 36,2 / 36,2 / 36,2 / 56,7px**.
  Toàn bộ nằm sẵn trong Bootstrap 6; không cần thêm một dòng CSS định hình nào.
- **Cổng điểm ảnh.** So bản dựng thu nhỏ về đúng khổ ảnh mẫu: phần chênh trên 24/255 là **5,89%** số điểm
  ảnh, và dồn hết vào nét chữ (8–11% trong các dải có chữ, 3,5% ở dải phân trang, 0% ở nền trang,
  0,2% ở dải chân thẻ) — tức giới hạn lượng tử hoá của tấm ảnh mẫu đã thu tỉ lệ, không phải lệch bố cục. Màu phẳng khớp
  tuyệt đối: nền trang `rgb(246,247,248)`, đầu bảng `rgb(8,10,12)`, dòng so le `rgb(243,243,243)`, dòng
  thường `rgb(255,255,255)`, huy hiệu xanh lá `rgb(0,177,90)`, huy hiệu vàng `rgb(255,201,0)`, ô đang chọn
  `rgb(0,135,254)`.
- **Responsive — đã đo ở 375px và 1115px.** Ở 375px, `.table-responsive` có `scrollWidth 452` so với
  `clientWidth 301` nên bảng cuộn ngang đúng như đề, còn bản thân trang không tràn
  (`documentElement.scrollWidth = 375 = innerWidth`). Ở 1115px `scrollWidth == clientWidth == 886px`,
  không cần cuộn.
- **Chế độ tối — có một chỗ phải viết tay.** `--bs-bg-body` và màu chữ tự đảo qua `light-dark()`; đo được
  `body` = `oklch(0.18 0.006 245)`, `.card` = `oklch(0.144 0.0048 245)`. Vấn đề: `thead` đã mang sẵn
  `data-bs-theme="dark"` nên trong đề tối nó nhận **đúng giá trị nền của `.card`** (đều
  `oklch(0.144 0.0048 245)`) và hàng đầu bảng hoà vào thẻ. Khối `@media (prefers-color-scheme: dark)` nâng
  `--bs-table-bg` của `th` lên `--bs-bg-3`, đo lại trên ảnh chụp: header `rgb(45,49,54)` so với dòng thường
  `rgb(8,10,12)` và dòng so le `rgb(19,21,23)`; chữ header vẫn `oklch(1 0 0)`, các huy hiệu trong bảng giữ
  `rgb(0,177,90)` + chữ trắng và `rgb(255,201,0)` + chữ `oklch(0.216 0.0072 245)` nên tương phản không giảm.
- **Tiếp cận.** `lang="vi"`, một `h4` duy nhất làm tên bảng, `scope="col"` cho sáu ô đầu bảng,
  `aria-label="Phân trang bảng kết quả học tập"` trên `nav`, `aria-current="page"` trên ô đang chọn,
  `aria-disabled` + `tabindex="-1"` do script cập nhật cho hai ô khuyết, `:focus-visible` vẽ vòng xanh cho
  `.page-link` và huy hiệu, `prefers-reduced-motion` tắt mọi `transition`. Tệp `js/script.js` nạp
  `defer` nên không chặn dựng DOM và vẫn chạy đúng sau bundle Bootstrap.
- **Tự chứa và không `!important`.** `css/style.css` không có lệnh `!important` nào. Danh mục nộp gồm
  ba mục: `ex29/index.html`, `ex29/css/style.css` và `ex29/js/script.js`. Vì trang thuần chữ và huy
  hiệu CSS nên `ex29` không có thư mục `images/` — cùng trường hợp với `ex01`, `ex09`, `ex10`,
  `ex15`, `ex16`, `ex17`, `ex22`, `ex24`, `ex26`. Cùng Bài 25 → Bài 28, đây là bài cần kết nối mạng ở lần
  mở đầu để tải CDN.
- **Cấu trúc và script đợt sửa.** `h1.visually-hidden` đặt tên trang cho trình đọc màn hình; `header`
  nhóm tiêu đề với học kỳ; `section` nhóm bảng và phân trang. Phân trang chuyển sang tệp
  `js/script.js` nạp `defer`; lớp `mx-auto` thay `justify-content-center` không có trong CSS Bootstrap 6.

## Bài 30 — Bảng điều khiển quản trị: Sidebar, Stat Cards & Progress (Bootstrap 6)

![Giao diện bài 30](screenshots/ex30.png)

**Mục tiêu.** Trang quản trị học phần dựng bằng **Bootstrap 6.0.0-alpha.2** nạp qua CDN, ghép đúng bốn
thành phần đề gọi tên: **sidebar điều hướng** (`aside.bg-inverse` chứa `ul.nav.flex-column`), **bốn thẻ
thống kê** (`row.g-5` + `md:col-3` + `card shadow-sm`), **thanh tiến độ** (`progress` / `progress-bar` sơn
màu bằng `theme-*`) và **danh sách chương** (`list-group.list-group-flush` gắn `badge` trạng thái). Bài này
nạp Bootstrap qua CDN nên bố cục và điều hướng do engine framework; bốn mục menu là neo trong trang
(`#tong-quan`, `#sinh-vien`, `#bai-tap`, `#bao-cao`), còn nút "Thêm bài tập" mở một `<dialog>`.
Tệp `js/script.js` nạp `defer` chỉ nối dòng mới vào danh sách khi biểu mẫu được gửi.

**Bố cục.** Hai cột nằm trong một `row`: sidebar 230px bên trái, `main.col` chiếm nốt 1050px còn lại.
Trang có `h1.visually-hidden`; `main` gồm `header` tiêu đề, `section` thống kê và `section` tiến độ theo chương.

| Vùng | Selector trong đề | Cách Bootstrap 6 dựng |
| --- | --- | --- |
| Nền trang | `body.bg-1` | `.bg-1` đọc `--bs-bg-1` qua `light-dark()` → `rgb(246,247,248)` |
| Khung hai cột | `.container-fluid.px-0 > .row.g-0.min-vh-100` | `.container-fluid` của v6 **là flexbox** (`justify-content:space-between; align-items:center`), không còn khối + padding như v5; `.row` = `flex-wrap:wrap` với `gap:var(--bs-gutter-y) var(--bs-gutter-x)`; `g-0` đưa gap về 0 |
| Sidebar | `aside.sidebar.bg-inverse.fg-white.p-5` | `.bg-inverse` đọc `--bs-inverse-bg` → `rgb(23,26,29)`; `p-5` = 1rem = **16px**; vì `.row > *` đặt `width:100%` nên bề rộng 230px là quy tắc hình học duy nhất phải viết tay |
| Đề mục sidebar | `h5.fw-bold.border-bottom.pb-3` | `h5` = `--bs-font-size-md` = **16px** (v6 hạ hẳn cỡ heading so với v5); `pb-3` = .5rem = 8px; `.border-bottom` = 1px `--bs-border-color` |
| Menu dọc | `ul.nav.flex-column.gap-1.mt-5` | `.nav` là flex, `flex-column` đổi trục; `gap-1` = .25rem = **4px**; `mt-5` = 1rem = 16px → nhịp menu **42px** |
| Mục menu | `a.nav-link.w-100.justify-content-start` | `.nav-link` là flex với đệm `.375rem .75rem` và `border-width:1px`; cộng dòng 24px ⇒ cao **38px** |
| Mục đang chọn | `.nav-link.active.bg-primary.fg-white.rounded` | `.rounded` = `--bs-rounded-size:.5rem` = **8px**; nền đặc phải khoá bằng CSS tác giả (xem mục "Chi tiết xử lý") |
| Mục không hoạt động | `.fg-white.fg-opacity-50` | `.fg-opacity-50{color:color-mix(in oklch,var(--bs-fg) 50%,transparent)}` → `rgb(255 255 255 / .5)`, đúng màu chữ ảnh mẫu |
| Cột chính | `main.col.p-7` | `.col{flex:1 0 0}`; `p-7` = 1.5rem = **24px** → vùng nội dung **1002px** ở viewport 1280px |
| Hàng tiêu đề | `.d-flex.justify-content-between.align-items-center.mb-7` | `mb-7` = 1.5rem = **24px** — v6 đếm bậc cách 0,25rem nên 7 không còn là 2rem như v5; hàng cao 32,6px |
| Đề mục trang | `h3.fw-bold.mb-0` | `h3` = `--bs-font-size-xl` = `clamp(1.5rem,1.1rem + .75vw,1.75rem)` = **27,2px** khi viewport ≥1067px, `line-height:1.2` |
| Nút | `button.btn.btn-solid.btn-sm.theme-primary` | `.btn-sm` trỏ vào `--bs-btn-input-sm-*`: `min-height:2rem`, đệm `.25rem .625rem`, font `--bs-font-size-sm` = 14px, bo góc `--bs-radius-5` = 8px ⇒ **131,3×32px** |
| Lưới thẻ | `.row.g-5.mb-7` | `g-5` đặt `--bs-gutter-x/y:1rem` ⇒ **gap 16px**; `:where(.row) > .md\:col-3{width:calc((100% + var(--bs-gutter-x)) * .25 - var(--bs-gutter-x))}` = **238,5px** từ breakpoint `md` (768px) |
| Thẻ thống kê | `.card.shadow-sm.border-0.h-100` | `.card-body` là **flex cột**, đệm `--bs-card-spacer-y/x` = `--bs-spacer-6` = **20px**, `gap:calc(20px * .5)` = 10px và `.card-body > *{margin-block:0}`; `h-100` đồng chiều cao **125,9px** |
| Nhãn KPI | `span.text-sm.fg-3` | `.text-sm` = 14px/21px; `.fg-3` = `--bs-fg-3` = gray-600 `rgb(108,117,125)` — đúng màu đo được trên ảnh mẫu |
| Giá trị KPI | `strong.fw-bold.text-xl.mb-0.fg-primary` | `.text-xl` dùng lại đúng clamp của `h3` (27,2px) **và** kèm `line-height:1.42857` ⇒ dòng 38,86px; `.fg-primary` = `--bs-primary-fg` = `rgb(0,106,201)` |
| Thanh tiến độ | `div.progress > div.progress-bar.theme-*` | `--bs-progress-height` mặc định 1rem nên bài ghi đè xuống **6px**; ray lấy `--bs-progress-bg:var(--bs-bg-2)`, `.progress-bar` lấy `--bs-theme-bg` và có `transition:width .6s` |
| Thẻ lớn | `div.card.shadow-sm.border-0` | `--bs-card-border-radius` = `--bs-radius-7` = .75rem = **12px**; `.shadow-sm` = hai lớp `0 1px 2px` + `0 2px 6px -.0625rem` |
| Đầu thẻ | `div.card-header.bg-white.fw-bold` | đệm `--bs-card-cap-padding-y/x` = `--bs-spacer-3`/`--bs-spacer-5` = **8px/16px** ⇒ cao **41px**; `border-bottom:1px solid var(--bs-theme-bg,var(--bs-card-border-color))` |
| Dòng danh sách | `li.list-group-item.d-flex.justify-content-between.align-items-center` | đệm `--bs-list-group-item-padding-y/x` = `--bs-spacer-2`/`--bs-spacer` = **6px/16px**; `.list-group-flush > .list-group-item` đổi viền thành `0 0 1px` và bỏ nét của dòng cuối ⇒ nhịp **37px**, dòng cuối 36px |
| Huy hiệu | `span.badge.theme-success` | `--bs-badge-font-size:clamp(12px,.75em,.75em)` = 12px, nặng `--bs-font-weight-semibold` = 600, đệm `.25em/.625em` = 3/7,5px, `min-height:1.375rem` ⇒ **140×22px**, bo góc 12px |

**Kỹ thuật.** `css/style.css` chỉ có sáu việc: phông chữ repo, bảng màu biến của bài, bề rộng sidebar,
chiều cao thanh tiến độ, trạng thái menu, neo cuộn — cùng ba khối truy cập / chế độ tối.

```css
/* 2. Sidebar rộng cố định 230px. .row > * đặt width:100% nhưng CSS
   tác giả nằm ngoài @layer của Bootstrap nên thắng mà không cần !important. */
.sidebar { width: 230px; }

/* 3. Thanh tiến độ mảnh 6px theo bản thiết kế (mặc định 1rem). */
.progress { --bs-progress-height: 6px; }

/* 4. Mục đang chọn phải là dải xanh đặc: .nav-link.active sơn
   --bs-theme-bg-subtle với độ đặc hiệu hai lớp, thắng cả .bg-primary. */
.sidebar .nav-link.active {
  background-color: var(--bs-primary-bg);
  color: var(--bs-white);
}

/* 5. .nav-link:hover đổ --bs-nav-link-hover-bg = bg-1, một mảng sáng chói
   trên nền tối của sidebar; đổi sang lớp trắng mờ lấy từ biến của bài. */
.sidebar .nav-link:not(.active):hover { background-color: var(--tint-on-dark); }

:where(.sidebar .nav-link, .btn):focus-visible {
  outline: 2px solid var(--bs-primary-bg, var(--brand-primary));
  outline-offset: 2px;
}

/* Neo trong trang: bốn mục sidebar cuộn tới #tong-quan, #sinh-vien, #bai-tap,
   #bao-cao; mỗi vùng chừa 24px phía trên để tiêu đề không dính mép cửa sổ. */
html { scroll-behavior: smooth; }
[id] { scroll-margin-block-start: 1.5rem; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .progress-bar, .sidebar .nav-link, .btn { transition: none; }
}

@media (prefers-color-scheme: dark) {
  .sidebar { --bs-fg: var(--bs-gray-900); }
  .sidebar .nav-link:not(.active) { color: var(--ink-dim); }
  .sidebar .nav-link:not(.active):hover { background-color: var(--shade-on-light); }
  .card-header.bg-white { --bs-bg: var(--bs-bg-body); }
}
```

**Tương tác.** Đã kiểm chứng thật bằng DevTools Protocol trên trang đang chạy:

- **Mục đang chọn** — `Tổng quan` mang `.active` + `aria-current="page"`; đo `getComputedStyle`: nền
  `rgb(0,135,254)`, chữ `rgb(255,255,255)`, bo góc 8px, cao 38px.
- **Rê chuột** — phát `Input.dispatchMouseEvent` vào tâm mục "Sinh viên": `matches(':hover')` trả `true`,
  nền đổi thành `rgb(255 255 255 / 10%)` theo quy tắc tác giả, chữ giữ `color-mix(… 50%, transparent)`.
- **Tiêu điểm bàn phím** — gửi phím Tab: `document.activeElement` là `.nav-link`,
  `matches(':focus-visible')` = `true`, `outline` = `2px solid rgb(0,135,254)` với `outline-offset:2px`.
- **Bốn thanh tiến độ** — ray `198,5×6px`; phần tô đo được **158,8 / 149 / 50 / 155px** =
  đúng `80% / 75% / 25% / 78%`, khớp `aria-valuenow` trên từng `role="progressbar"`.
- **Nhịp menu đều** — đỉnh bốn mục nằm tại y = 60,2 / 102,2 / 144,2 / 186,2 ⇒ 42px một mục
  (38px ô + 4px `gap-1`), không cần dòng CSS nào căn khoảng cách.
- **Bốn mục sidebar là neo thật, không còn `href="#"`.** Vùng nội dung được gắn id
  `#tong-quan` (hàng tiêu đề), `#sinh-vien` (bốn thẻ KPI), `#bai-tap` (thẻ "Tiến độ theo chương") và
  `#bao-cao` (chính `ul.list-group`). Bấm "Báo cáo" đo được `location.hash === "#bao-cao"`; ở
  1280×900 trang gọn một màn nên `scrollY` giữ 0 — `scroll-margin-block-start:1.5rem` chỉ phát huy khi
  nội dung dài ra (đã kiểm chứng ở 375px, nơi trang cuộn được).
- **Nút "+ Thêm bài tập" có hành động thật.** Trước đây nút chỉ tô màu, bấm không ra gì. Nay nó mang
  `data-bs-toggle="dialog" data-bs-target="#themBaiTap"` mở một `<dialog class="dialog">` gồm hai
  trường `.form-field` (tên bài tập `required` + chọn chương) và khối submit nối thêm một
  `li.list-group-item` vào cuối `#bao-cao`. Đo theo vòng đầy đủ: bấm nút → `dialog.open === true`;
  nhập "Bài 6 — Async & Promise" + "Chương 2: JavaScript DOM" → `form.requestSubmit()` → danh sách
  tăng **4 → 5 dòng**, dòng mới `"Chương 2: JavaScript DOM — Bài 6 — Async & Promise"` kèm
  `span.badge.theme-primary` "Mới 0%", `dialog.open === false` và ô nhập đã xoá sạch.
- **Hộp danh sách tự thông báo.** `#bao-cao` mang `aria-live="polite"` nên dòng thêm mới được trình đọc
  màn hình đọc mà không cắt ngang người dùng.
- **Dialog đóng không làm lệch bố cục.** `<dialog>` ở trạng thái đóng có `display:none` — đo
  `getComputedStyle(themBaiTap).display === "none"` ngay khi tải trang, nên ảnh chụp 1280×640 của bài
  **không đổi một điểm ảnh nào** so với bản trước khi thêm hộp thoại.

**Chi tiết xử lý.**

- **Năm tên lớp trong hướng dẫn không tồn tại ở Bootstrap 6.0.0-alpha.2 — kiểm tra trên tệp CSS thật nạp
  từ CDN (418.457 byte).** `md-col-3`, `w-180`, `fw-white`, `fw-opacity-50`, `btn-7` đều xuất hiện
  **0 lần**; `.fs-4` cũng không (chuỗi "fs-4" duy nhất nằm trong `.fs-4xl`). Bản đúng: `md:col-3`
  (breakpoint viết bằng dấu hai chấm), `w-100`, `.fg-white`, `.fg-opacity-50`, `.btn-sm`.
- **Phải dùng `.text-xl`, không phải `.fs-xl`.** Hai lớp cho cùng cỡ chữ 27,2px vì chúng dùng chung một
  `clamp`, nhưng chỉ `.text-xl` khai báo `line-height:1.42857`. Dòng 38,86px ngắn hơn dòng thừa kế
  1,9px — đủ để bốn thanh tiến độ rơi đúng hàng so với ảnh mẫu; với `.fs-xl` cả bốn thanh lệch xuống
  dưới và thẻ cao thêm 2px.
- **`.nav-link.active` thắng `.bg-primary`.** Quy tắc
  `.nav-link.active{background-color:var(--bs-theme-bg-subtle,var(--bs-nav-link-active-bg))}` có độ đặc
  hiệu (0,2,0) còn `.bg-primary` chỉ (0,1,0), nên nếu chỉ gắn lớp tiện ích thì mục đang chọn hiện ra một
  dải xanh rất nhạt thay vì xanh đặc như mẫu. Bài khoá lại bằng `.sidebar .nav-link.active`.
- **`.btn` trần sơn xám.** Nền nút là `background-color:var(--bs-btn-bg,var(--bs-bg-2))`; biến
  `--bs-btn-bg` chỉ do các lớp biến thể gán, mà biến thể mặc định không tồn tại. Phải thêm `.btn-solid`
  (khai báo `--bs-btn-bg:var(--bs-theme-bg)`) thì nút mới đọc `rgb(0,135,254)` của `.theme-primary`.
- **Ảnh mẫu ghi "Sinh viên 80%", hướng dẫn ghi `88%`.** Đo trực tiếp trên ảnh: phần tô xanh dài 104px ảnh
  = 158,5px CSS trên ray 198,5px ⇒ **80%**. Ba thanh còn lại đo được 73,9 / 24,6 / 77,7px ảnh, khớp lần lượt
  75 / 25 / 78% mà hướng dẫn nêu, nên phép đo là đáng tin. Bài làm theo ảnh mẫu và giữ `aria-valuenow` đúng
  số hiển thị.
- **HÌNH HỌC ĐO TRÊN ẢNH MẪU.** Ảnh mẫu 842×428px là bản chụp trang ở viewport **1280×640** thu còn
  **0,65625** (840/1280); đỉnh trang nằm ở y = 4,5 và mép trái ở x = 1,5. Quy ngược ra CSS: sidebar
  **230px**, đệm sidebar **16px**, nhịp menu **42px**, ô menu **38px**, đệm cột chính **24px** ⇒ nội dung
  **1002px**, bốn thẻ **238,5px** cách nhau **16px**, thẻ cao **125,9px**, ray tiến độ **198,5×6px**, thẻ lớn
  **1002×188px** bo góc 12px, đầu thẻ **41px**, dòng danh sách **37px**, huy hiệu **140×22px**.
- **Cổng điểm ảnh.** Render 1280×640 với `deviceScaleFactor:0,65625` — đúng cách ảnh mẫu sinh ra, thay vì
  tự thu bằng trung bình khối (cách đó làm lệch các đường kẻ 1px) — rồi so từng điểm ảnh: phần chênh trên
  24/255 là **4,07%** số điểm ảnh và nằm trọn trên nét chữ. Đo theo dải: hàng tiêu đề + nút 19,3%, bốn thẻ
  KPI 4,2%, dải thanh tiến độ 3,9%, sidebar 3,5%, thẻ lớn 2,8%, còn dải đệm giữa hai cột chỉ 0,25% — tức
  phần còn lại là lượng tử hoá của ảnh mẫu đã thu tỉ lệ, không phải lệch bố cục. Hình học lệch dưới 1,5px
  CSS ở mọi mốc: pill menu Δ0, bốn ray tiến độ Δ−0,7, bốn huy hiệu Δ−0,7, nhịp dòng danh sách Δ0, mép trái
  thẻ Δ0.
- **Chế độ tối — hai chỗ phải viết tay.** `.bg-inverse` lật sang gần trắng nhưng `.fg-white` vẫn ghim
  `#fff`, nên ba mục menu biến mất trên nền sáng; khối dark gán lại `--bs-fg` cho sidebar và sơn chữ mục
  không hoạt động bằng `var(--ink-dim)` = `rgb(33 37 41 / 60%)`. `.card-header.bg-white` cũng ghim nền trắng nên đổi sang
  `--bs-bg-body`. Đo lại trên ảnh chụp: body `oklch(0.18 0.006 245)`, header `oklch(0.144 0.0048 245)`,
  bốn giá trị KPI tự sáng lên `oklch(0.68…)` / `(0.71…)` / `(0.90…)` / `(0.68…)`, pill đang chọn vẫn
  `rgb(0,135,254)` + chữ trắng, bốn huy hiệu giữ nguyên cặp nền–chữ nên tương phản không giảm.
- **Bảng màu biến riêng cho bài (`:root`).** Trước đây khối dark viết tay `rgb(33 37 41 / 60%)`,
  `rgb(255 255 255 / 10%)` và `rgb(0 0 0 / 8%)` ngay trong selector; nay bốn giá trị đó — cùng
  `--brand-primary: rgb(0 135 254)` làm dự phòng cho vòng tiêu điểm — được khai báo một lần trong `:root`
  dưới tên `--ink-dim`, `--tint-on-dark`, `--shade-on-light`, và mọi quy tắc chỉ tham chiếu bằng `var()`.
  Giá trị tính ra không đổi (đã so ảnh chụp trước/sau: **0 điểm ảnh**), nhưng đổi một màu của bài giờ là sửa
  một dòng. Cách làm này áp dụng thống nhất cho cả sáu bài ex25 → ex30.
- **Hộp thoại thêm bài tập không làm hỏng ảnh mẫu.** Vì `<dialog>` đóng có `display:none`, thêm cả khối
  `#themBaiTap` vào cuối `</main>` không dịch chuyển một phần tử nào — render lại 1280×640 khớp 100% bản
  trước. Tệp `js/script.js` nạp `defer` chỉ làm ba việc: `preventDefault()`, nối `li.list-group-item` vào
  `#bao-cao` theo đúng cấu trúc sẵn có, rồi bấm nút `.btn-close` của chính hộp thoại
  (`form="formThemBaiTap"` cho phép nút nằm ngoài `<form>` vẫn gửi được biểu mẫu).
- **Responsive — đã đo ở 375px, 768px và 1280px.** Ở 1280px bốn thẻ xếp một hàng, rộng 238,5px; ở 768px
  `md:col-3` vừa kích hoạt nên vẫn bốn cột nhưng hẹp còn 111px; dưới 768px lưới tự xếp một cột (327px ở
  375px) và `main.col` dồn xuống dưới sidebar vì `.col{flex:1 0 0}` có `min-width:auto` — phần tử không co
  dưới nội dung nên `.row` (`flex-wrap:wrap`) ngắt dòng. Không khổ nào tràn ngang:
  `documentElement.scrollWidth == innerWidth` ở cả ba mốc.
- **Tiếp cận.** `lang="vi"`; `ul.nav` mang `aria-label="Điều hướng quản trị"`; mục đang chọn có
  `aria-current="page"`; mỗi `div.progress` có `role="progressbar"` kèm `aria-label` mô tả số phần trăm và
  bộ `aria-valuenow/min/max`; nút là `<button type="button">` vì không gửi biểu mẫu; `:focus-visible` vẽ
  vòng xanh 2px cho liên kết và nút; `prefers-reduced-motion` tắt `transition` của `.progress-bar`,
  `.nav-link` và `.btn`, đồng thời đặt lại `scroll-behavior:auto` để neo không cuộn mượt.
- **Tiếp cận đợt sửa.** `#bao-cao` nhận `aria-live="polite"` để trình đọc màn hình đọc dòng vừa thêm;
  `<dialog>` gắn `aria-labelledby="themBaiTapTitle"`, hai trường đều có `<label for>` khớp `id`
  (`tenBaiTap` `required`, `chonChuong`), nút đóng và nút "Hủy" là `<button type="button">` có
  `aria-label`/chữ visibly.
- **Tự chứa và không `!important`.** `css/style.css` không có lệnh `!important` nào. Danh mục nộp gồm
  ba mục: `ex30/index.html`, `ex30/css/style.css` và `ex30/js/script.js`. Trang thuần chữ + khối màu nên
  `ex30` không có thư mục `images/` — cùng trường hợp với `ex01`, `ex09`, `ex10`, `ex15`, `ex16`, `ex17`,
  `ex22`, `ex24`, `ex26`, `ex29`. Đây là bài thứ sáu nối tiếp Bài 25 → Bài 29, tức cũng cần kết nối mạng ở
  lần mở đầu để tải CDN.
- **Cấu trúc ngữ nghĩa đợt sửa.** `h1.visually-hidden` cung cấp tên trang; `header` nhóm tiêu đề và nút
  thêm; `section#sinh-vien` nhóm bốn thẻ KPI; `section#bai-tap` nhóm tiến độ và danh sách chương. Logic
  thêm dòng đã tách khỏi HTML sang `js/script.js` nạp `defer`.

## Kỹ thuật áp dụng chung cho ex01 - ex30

- **Biến CSS**: mỗi bài có khối `:root`; màu sắc, khoảng cách và bán kính bo góc dùng chung được
  khai báo một lần ở đó rồi tham chiếu bằng `var(…)`, nên chế độ tối chỉ cần ghi đè biến.
- **Bố cục hiện đại**: CSS Grid (`repeat(3, 1fr)`, `2fr 1fr`, `300px 1fr`, `span 2`)
  và Flexbox. `float` chỉ còn ở những bài đề yêu cầu rõ ảnh chạy trong lòng chữ
  (Bài 02, Bài 03, Bài 04, Bài 07).
- **Responsive**: mỗi bài tự viết có ít nhất một `@media (max-width: …)` để xếp lại cột trên màn hẹp;
  riêng **Bài 25**, **Bài 26**, **Bài 27**, **Bài 28**, **Bài 29** và **Bài 30** phó phần này cho các breakpoint của Bootstrap 6
  (576 / 768 / 1024 / 1280 / 1536px).
- **Dark mode**: **28/30 bài** có khối `@media (prefers-color-scheme: dark)` và đã chỉnh màu
  chữ trong chế độ tối để bảo đảm tương phản (WCAG AA). Hai bài ngoại lệ: **Bài 22** chuyển đề tài bằng
  nút gạt JavaScript (`:root` ↔ `body.toi`) vì đó chính là nội dung đề bài yêu cầu; **Bài 20** là trang hiệu
  ứng ảnh thuần CSS theo đặc tả cố định nên không có khối dark.
- **Không có màu cứng nằm trong `@media` ở ex25 → ex30.** Sau đợt sửa theo góp ý, mọi giá trị chỉ dùng
  cho chế độ tối đều được đặt tên trong `:root` rồi mới tham chiếu: `--brand-primary` `rgb(0 135 254)`
  (dự phòng cho vòng tiêu điểm khi CDN chưa tải), `--surface-dark` `#1b1d21`, `--border-dark` `#33373d`,
  `--hairline-dark` `#2a2d31`, `--success-deep` `#067a41`, `--danger-deep` `#b0204a`,
  `--overlay-dark` `color-mix(in oklch, rgb(0 0 0) 68%, transparent)`, `--border-translucent`
  `rgb(255 255 255 / .2)`, `--tint-on-dark` `rgb(255 255 255 / .1)`, `--shade-on-light`
  `rgb(0 0 0 / .08)`, `--ink-dim` `rgb(33 37 41 / .6)`. Đây chính là gợi ý "khai báo các biến như
  `--brand-primary`, `--surface`, `--border`" trong nhận xét Bài 25.
- **Ảnh khai báo kích thước nội tại.** Mọi `<img>` của ex25, ex27 và ex28 mang `width`/`height` đúng số đo
  thật của tệp (đọc từ IHDR, ví dụ `342×182`, `336×177`, `343×190` — không còn `640×480` ước lượng) kèm
  `decoding="async"`, để vùng ảnh được chừa sẵn và bố cục không nhảy khi ảnh tải xong (CLS).
- **Không còn `href="#"`.** Sau đợt sửa, sáu bài ex25 → ex30 không có một liên kết giả nào: thẻ bài 25 trỏ
  `#gioi-thieu`/`#diem-den`/`#lien-he` và mỗi nút "Xem thêm" trỏ đúng id thẻ của mình; bảng bài 29 có
  `#bang-ket-qua` làm neo dự phòng cho phân trang khi tắt JS; sidebar bài 30 trỏ
  `#tong-quan`/`#sinh-vien`/`#bai-tap`/`#bao-cao`. Kèm theo là `scroll-behavior:smooth` +
  `scroll-margin-block-start` (và `scroll-behavior:auto` trong `prefers-reduced-motion`) để neo đáp xuống
  đúng vị trí thay vì bị header che.
- **ID và chuỗi khớp đặc tả.** Bài 26 đổi `dang-ky` → `frmClb`, `maSV` → `maSv` (cả `id` lẫn `for` của
  nhãn), và dấu phân cách trong kết quả từ ` / Kỹ năng:` → ` | Kỹ năng:` đúng như đề ghi.
- **Vùng nội dung đổi bằng JS có `aria-live="polite"`.** `#ketQua` (bài 26), `#mdBody` (bài 27) và
  `#bao-cao` (bài 30) đều thông báo cho trình đọc màn hình khi nội dung thay đổi; các `<dialog>` gắn
  `aria-labelledby` trỏ tới tiêu đề của chính nó.
- **Tiêu điểm bàn phím**: mọi bài có khối `:focus-visible` vẽ lại viền tiêu điểm; Bài 20 cần 13
  selector riêng vì các điều khiển là radio ẩn.
- **Giảm hiệu ứng**: mọi bài có `@media (prefers-reduced-motion: reduce)` tắt `transition`,
  `animation` và `scroll-behavior` khi hệ thống yêu cầu.
- **Nạp trang**: **12 bài có JavaScript** (12, 13, 14, 15, 16, 17, 22, 25, 26, 27, 29, 30). Bài 12 → Bài 17,
  Bài 22, Bài 27, Bài 29 và Bài 30 đặt code trong tệp `js/script.js` nạp bằng
  `<script src="js/script.js" defer>`; Bài 26 đặt tệp ở cuối `<body>` nên biểu mẫu đã dựng xong; Bài 25
  giữ khối `<script type="module">` nội tuyến để khép drawer. Script cục bộ dùng dạng classic + `defer`
  để mở bằng chuột kép qua `file://` không gặp CORS của ES module cục bộ. Bài 28 không có JS do bài
  viết; các bài còn lại không có JS.
- **Sáu bài dùng Bootstrap 6.0.0-alpha.2 (ex25 → ex30)** luôn nạp bundle bằng
  `<script type="module">` — bản 6 là ES module nên không còn gán `window.bootstrap`. Phần việc của JS ở
  từng bài: **Bài 25** thêm ~10 dòng để khép drawer trên màn hẹp sau khi bấm neo (nạp `defer`/`type="module"`
  đều không đủ vì neo thuộc tính `#…` phải tự xử); **Bài 26** là tệp `js/script.js` đặt cuối `<body>` để
  kiểm tra biểu mẫu sau khi DOM dựng xong; **Bài 27**, **Bài 29** và **Bài 30** dùng tệp `js/script.js`
  nạp `defer` cho dialog, phân trang và form thêm bài tập;
  **Bài 28** *viết 0 dòng JS*, carousel và tab chạy hoàn toàn bằng data-api
  (`data-bs-autoplay="true"`, `data-bs-toggle="tab"`); **Bài 29** chỉ đổi lớp/ARIA trên thanh phân trang;
  **Bài 30** nối một `li.list-group-item` khi gửi biểu mẫu trong dialog. Vì thế số bài có JS tăng từ 10 lên 12
  sau đợt sửa theo góp ý.
- **JavaScript ES6+**: arrow function cho mọi hàm hỗ trợ và callback
  (`const createCard = (wonder) => { … }`, `.map((wonder) => createCard(wonder))`),
  DOM API (`createElement`, `textContent`, `replaceChildren`) thay vì nối chuỗi `innerHTML`.
- **Mảng hiện đại**: Bài 12 dựng danh sách bằng `map`/`filter`, Bài 13 dùng
  `flatMap`, Bài 14 render lưới bằng `map`, Bài 15 suy ra bàn phím bằng `map`/`filter`/`reduce`,
  Bài 16 tính id kế tiếp bằng `reduce`, Bài 17 gộp kết quả kiểm tra bằng `reduce`.
- **Tiếp cận**: `role="timer"`, `role="status"`, `role="switch"`, `role="group"`,
  `aria-live="polite"`, `aria-invalid`, `aria-checked`, `aria-label`, `aria-required`,
  `alt` cho mọi ảnh, nhãn ẩn `.an-bia`/`.visually-hidden`, `<figure>`/`<figcaption>`.
- **Biểu mẫu**: ô bắt buộc đánh dấu `required` + `aria-required`; bài tự kiểm tra dữ liệu
  thêm `novalidate` để thông báo của JavaScript hiển thị được.
- **Metadata**: mọi trang đều có `<title>` và `<meta name="description">`.
- **Tệp dự án**: `.gitignore` bỏ tệp rác của hệ điều hành và thư mục build;
  `package.json` khai báo metadata cùng script `npm run serve`.
- **Cách viết tài liệu**: Bài 01 → Bài 12 mô tả theo bảng vì chung một khuôn; Bài 13 → Bài 30 mỗi
  bài một mục và **cùng sáu khối**: ảnh chụp, **Mục tiêu.**, **Bố cục.**, **Kỹ thuật.**,
  **Tương tác.**, **Chi tiết xử lý.**


## Lịch sử commit

Nhận xét của giảng viên chỉ ra hai chỗ chưa đạt về cách ghi lịch sử: **toàn bộ `ex25` nằm gọn trong một
commit duy nhất** và **`ex26` chỉ có hai commit cách nhau đúng một giây**. Cả hai đều là lỗi quy trình thật.

Cách xử lý:

- **Nguyên tắc từ nay:** mỗi commit chỉ **một tệp** (`git add exNN/ten/tep` rồi commit riêng), thông điệp
  conventional viết thường theo thể loại (`fix(ex25): …`, `docs(readme): …`). Một đợt sửa vì thế hiện ra
  đúng trình tự công việc — cấu trúc → markup → style → script → tài liệu — thay vì một nhồi lớn.
- **Không viết lại lịch sử đã push.** Chia lại các commit cũ của `ex25`/`ex26` bắt buộc phải rebase và force
  push lên `main`, tức ghi đè lịch sử công khai; và tạo cảm giác "nhiều bước" bằng cách đặt lại
  `GIT_AUTHOR_DATE` thì là dữ kiện giả. Vì vậy hai commit gốc vẫn giữ nguyên, còn toàn bộ các bước sửa đều
  được commit tách từng tệp như trên.
- **Lịch sử của đợt sửa theo góp ý Bài 25–30** gồm 14 commit một-tệp cho `ex25` → `ex30` và `README.md`.
- **Lịch sử của đợt sửa theo góp ý Bài 27–28, áp dụng tiếp cho Bài 29–30** gồm 12 commit một-tệp:
  ba tệp mã nguồn bài 27–28, bốn tệp mã nguồn bài 29–30, bốn ảnh bài 28 và README. Xem
  `git log --oneline --name-only` để đối chiếu.

## Ảnh chụp giao diện

Ảnh chính chụp bằng Chrome ở chiều rộng 1280px, chế độ sáng. Bài 28 có thêm bộ ảnh desktop/mobile
ở cả chế độ sáng và tối để kiểm chứng container chung và footer.

| Bài | Kết quả |
| --- | --- |
| Bài 01 — Bốn mùa | ![Giao diện bài 01](screenshots/ex01.png) |
| Bài 02 — Hành trình Trung Hoa | ![Giao diện bài 02](screenshots/ex02.png) |
| Bài 03 — Vịnh Hạ Long | ![Giao diện bài 03](screenshots/ex03.png) |
| Bài 04 — Đà Nẵng | ![Giao diện bài 04](screenshots/ex04.png) |
| Bài 05 — Hoa tươi Nhân Ái | ![Giao diện bài 05](screenshots/ex05.png) |
| Bài 06 — Các món ngon Hà Nội | ![Giao diện bài 06](screenshots/ex06.png) |
| Bài 07 — Khuyến mãi Double Rich | ![Giao diện bài 07](screenshots/ex07.png) |
| Bài 08 — Ai? Cái gì? Ở đâu? | ![Giao diện bài 08](screenshots/ex08.png) |
| Bài 09 — Hồ sơ cá nhân | ![Giao diện bài 09](screenshots/ex09.png) |
| Bài 10 — Biểu mẫu liên hệ | ![Giao diện bài 10](screenshots/ex10.png) |
| Bài 11 — Thư viện ảnh Việt Nam | ![Giao diện bài 11](screenshots/ex11.png) |
| Bài 12 — In lịch tờ | ![Giao diện bài 12](screenshots/ex12.png) |
| Bài 12 — Ngày không tồn tại | ![Bài 12 báo lỗi 31/02](screenshots/ex12-loi.png) |
| Bài 13 — Đồng hồ số | ![Giao diện bài 13](screenshots/ex13.png) |
| Bài 14 — 6 kỳ quan | ![Giao diện bài 14](screenshots/ex14.png) |
| Bài 15 — Máy tính bỏ túi | ![Giao diện bài 15](screenshots/ex15.png) |
| Bài 16 — Danh sách việc | ![Giao diện bài 16](screenshots/ex16.png) |
| Bài 16 — Ô nhập trống | ![Bài 16 báo lỗi khi bỏ trống](screenshots/ex16-trong.png) |
| Bài 17 — Kiểm tra biểu mẫu | ![Giao diện bài 17](screenshots/ex17.png) |
| Bài 17 — Dữ liệu không hợp lệ | ![Bài 17 báo lỗi từng trường](screenshots/ex17-loi.png) |
| Bài 17 — Dữ liệu hợp lệ | ![Bài 17 báo thành công](screenshots/ex17-hop-le.png) |
| Bài 18 — Bông điên điển | ![Giao diện bài 18](screenshots/ex18.png) |
| Bài 19 — Mũi Né | ![Giao diện bài 19](screenshots/ex19.png) |
| Bài 20 — Hiệu ứng ảnh | ![Giao diện bài 20](screenshots/ex20.png) |
| Bài 21 — Cổng thông tin Grid | ![Giao diện bài 21](screenshots/ex21.png) |
| Bài 22 — Chế độ Tối (mặc định) | ![Giao diện bài 22 chế độ Tối](screenshots/ex22.png) |
| Bài 22 — Chế độ Sáng (sau khi bật nút) | ![Giao diện bài 22 chế độ Sáng](screenshots/ex22-sang.png) |
| Bài 23 — Thư viện ảnh Hover | ![Giao diện bài 23](screenshots/ex23.png) |
| Bài 24 — Bảng giá 3 gói | ![Giao diện bài 24](screenshots/ex24.png) |
| Bài 25 — Trang du lịch Bootstrap 6 | ![Giao diện bài 25](screenshots/ex25.png) |
| Bài 26 — Form đăng ký CLB Bootstrap 6 | ![Giao diện bài 26](screenshots/ex26.png) |
| Bài 27 — Card, Dialog & Accordion Bootstrap 6 | ![Giao diện bài 27](screenshots/ex27.png) |
| Bài 28 — Carousel & Tabs Bootstrap 6 | ![Giao diện bài 28](screenshots/ex28.png) |
| Bài 28 — Desktop, tối | ![Bài 28 desktop tối](screenshots/ex28-dark.png) |
| Bài 28 — Mobile, sáng | ![Bài 28 mobile sáng](screenshots/ex28-mobile.png) |
| Bài 28 — Mobile, tối | ![Bài 28 mobile tối](screenshots/ex28-mobile-dark.png) |
| Bài 29 — Bảng dữ liệu & Phân trang Bootstrap 6 | ![Giao diện bài 29](screenshots/ex29.png) |
| Bài 30 — Bảng điều khiển quản trị Bootstrap 6 | ![Giao diện bài 30](screenshots/ex30.png) |

Không còn bài nào hiển thị ảnh vỡ: mọi thẻ `<img>` và mọi `background-image` trong
`ex01` - `ex30` đều trỏ tới tệp có thật trong thư mục `images/` của chính bài đó. Bài 22,
bài 24, bài 26, bài 29 và bài 30 không tham chiếu tệp ảnh nào — riêng Bài 29 là trang bảng thuần chữ và huy hiệu CSS,
còn Bài 30 là bảng điều khiển thuần chữ, khối màu và thanh tiến độ.

## Quy ước dùng lại tệp ảnh giữa các bài

Nhiều bài dùng chung một bộ ảnh nhưng đề chỉ liệt kê tên tệp ở bài xuất hiện lần đầu. Khi đó bài
sau giữ nguyên tên và tệp ảnh của bài trước:

| Bài | Ảnh | Lấy lại từ |
| --- | --- | --- |
| Bài 11 → Bài 14 → Bài 23 → Bài 25 → Bài 27 → Bài 28 | Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha | `ex11/images/1-vinh-ha-long.jpg` … `6-phong-nha.jpg` |
| Bài 5 → Bài 20 | Hoa hồng | `ex05/images/Rose.gif` → `ex20/images/hoahong.gif` |

Những ảnh chưa từng xuất hiện ở bài trước thì tự tạo và giữ đúng tên đề yêu cầu: chữ số LED
`00.gif` - `09.gif`, `haicham.gif` (bài 13); `nen.gif` (bài 12); `diendien.jpg` (bài 18);
`muine.jpg` (bài 19); `logo.gif`, `nen_banner.jpg`, `qcao1.gif`, `qcao2.gif` (bài 21).
Riêng bài 14 và bài 23 dùng lại nguyên tên đánh số `1-vinh-ha-long.jpg` … `6-phong-nha.jpg` của bài 11.
Bài 25 chỉ dùng ba ảnh mà đề liệt kê — `1-vinh-ha-long.jpg`, `3-thac-ban-gioc.jpg`,
`4-fansipan.jpg` — sao chép thẳng từ `ex23/images/` nên nội dung từng byte vẫn như bản gốc.
Bài 26 là biểu mẫu thuần nên không có thư mục `images/`; dấu tick của ô `.check` và mũi tên
`<select>` đều là SVG nằm sẵn trong CSS của Bootstrap. Bài 27 lấy tiếp ba ảnh còn lại của cùng bộ
kỳ quan — `2-son-doong.jpg`, `5-mekong.jpg`, `6-phong-nha.jpg` — cũng sao chép nguyên byte từ
thư mục ảnh của Bài 11. Bài 28 dùng ba slide đầu của chính bộ đó — `1-vinh-ha-long.jpg`,
`2-son-doong.jpg`, `3-thac-ban-gioc.jpg` — nên cả ba tệp trong `ex28/images/` trùng từng byte với
bản ở `ex11/images/`; không có ảnh nào phải tạo mới. Bài 29 là trang bảng thuần — nội dung hoàn toàn là
chữ và huy hiệu CSS — nên không có thư mục `images/`. Bài 30 cũng vậy: sidebar, thẻ thống kê, thanh tiến độ
và danh sách chương đều dựng bằng chữ và khối màu, không có tài nguyên ảnh nào.

## Cài đặt (Installation)

Repo chỉ gồm tệp tĩnh nên không cần cài dependency.

```bash
git clone https://github.com/hieuncbds28/cse122-2551261024.git
cd cse122-2551261024
```

Yêu cầu duy nhất là một trình duyệt hiện đại (Chrome, Edge, Firefox). Nếu muốn chạy qua máy chủ
tĩnh thì cần Python 3 hoặc Node.js để dùng các lệnh ở mục dưới.

Riêng **Bài 25**, **Bài 26**, **Bài 27**, **Bài 28**, **Bài 29** và **Bài 30** nạp Bootstrap 6.0.0-alpha.2 từ CDN nên lần mở đầu
cần kết nối mạng; 23 bài còn lại chạy hoàn toàn ngoại tuyến.

## Cách chạy (Usage)

- **Cách 1 (nhanh nhất):** mở trực tiếp `ex<n>/index.html` bằng trình duyệt.
- **Cách 2 (Live Server):** chuột phải vào `index.html` → *Open with Live Server*.
- **Cách 3 (máy chủ tĩnh):** chạy `npm run serve` (tương đương
  `python -m http.server 8000`) trong thư mục repo rồi mở
  `http://localhost:8000/ex16/`.
- **Bài 25:** cả ba cách đều dùng được — đã kiểm chứng drawer mở/đóng bằng nút hamburger khi mở
  tệp thẳng từ `file://` lẫn khi chạy qua máy chủ tĩnh.
- **Bài 26:** cả ba cách đều dùng được — đã kiểm chứng bằng DevTools Protocol: gửi đủ dữ liệu in
  hộp xanh "Đăng ký thành công: …", bỏ trống họ tên hoặc nhập email sai thì hộp ẩn và tiêu điểm
  nhảy đúng vào ô sai, nút "Nhập lại" ẩn hộp trở lại.
- **Bài 27:** cả ba cách đều dùng được — đã kiểm chứng bằng DevTools Protocol: bấm "Chi tiết" ở từng
  card thì hộp thoại mở ra với tiêu đề và mô tả đúng của địa danh ấy, đóng bằng phím Esc, bằng nút
  nhân × hoặc bằng nút "Đóng" dưới chân hộp; hai mục accordion loại trừ nhau nên luôn chỉ một mục
  mở; lưới đổi 1 → 2 → 3 cột tại 576px và 1024px, và màu nền tối đảo đúng theo
  `prefers-color-scheme`.
- **Bài 28:** cả ba cách đều dùng được — trang cần mạng để tải CDN — đã kiểm chứng bằng DevTools
  Protocol: carousel tự chạy hết 876 → 1752px theo nhịp 5 giây, bấm "Tiếp"/"Trước" hoặc ô chỉ mục đều
  đổi đúng ảnh, phím mũi sang phải cũng trượt; hai đầu danh sách nối vòng nên không bị kẹt; ba nút
  Pills đổi đúng khung nội dung và tự cập nhật `aria-selected`; carousel rộng 376 / 676 / 876px ở
  400 / 700 / 1280px.
- **Bài 29:** cả ba cách đều dùng được — trang cần mạng để tải CDN — đã kiểm chứng bằng DevTools
  Protocol: bấm `2` rồi `next` hai lần, `prev` hai lần, `3`, `1` — lớp `.active`, `aria-current="page"` và
  cặp `disabled` / `tabindex="-1"` / `aria-disabled` của hai ô Trước–Sau luôn đúng, ở hai đầu danh sách
  nút bị kẹp không nhảy quá trang; rê chuột vào dòng 3 làm nền dòng sáng lên `rgb(238,238,238)`; bảng cuộn
  ngang ở 375px (`scrollWidth 452` > `clientWidth 301`) mà trang không tràn; màu đảo đúng theo
  `prefers-color-scheme`.
- **Bài 30:** cả ba cách đều dùng được — trang cần mạng để tải CDN — đã kiểm chứng bằng DevTools
  Protocol: mục "Tổng quan" giữ `.active` + `aria-current="page"` với nền `rgb(0,135,254)`; rê chuột vào mục
  "Sinh viên" làm nền đổi thành `rgb(255 255 255 / 10%)`; phím Tab dừng lại liên kết đầu tiên và vẽ
  `outline: 2px solid rgb(0,135,254)` (`:focus-visible` khớp); bốn thanh tiến độ đo được 158,8 / 149 / 50 /
  155px trên ray 198,5px tức đúng 80 / 75 / 25 / 78%; lưới đổi 1 → 4 cột tại 768px và không khổ nào tràn
  ngang (375 / 768 / 1280px); màu đảo đúng theo `prefers-color-scheme`.

## Tác giả / Liên hệ (Author / Contact)

- **Sinh viên:** hieuncbds28
- **MSSV:** 2551261024
- **Môn học:** CSE122 — Lập trình ứng dụng Web
- **Email:** hieuncbds28@gmail.com
- **GitHub:** https://github.com/hieuncbds28/cse122-2551261024

Góp ý hoặc yêu cầu hỗ trợ có thể gửi qua email trên hoặc mở Issue trong repository.
