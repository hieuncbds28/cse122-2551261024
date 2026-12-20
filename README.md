# CSE122 — Bài tập Lập trình Web (2551261024)

Repository lưu các bài tập thực hành của môn **CSE122 — Lập trình ứng dụng Web**,
mỗi bài nằm trong một thư mục riêng đánh số `ex01`, `ex02`, ... theo thứ tự bài tập
trong giáo trình. Bài có phần tương tác gồm bộ ba `index.html`, `css/style.css`,
`js/script.js`; bài thuần bố cục chỉ có `index.html` và `css/style.css` theo đúng
cấu trúc bắt buộc trong đề.

## Mô tả (Description)

Repository gồm 24 bài tập lập trình web của môn **CSE122**, chia thành ba nhóm:

- **Bài bố cục thuần (ex01 - ex11, ex18, ex19, ex21):** dựng trang bằng HTML ngữ nghĩa và CSS
  Grid / Flexbox, không có JavaScript.
- **Bài tương tác (ex12 - ex17, ex22):** có `js/script.js` xử lý lịch tờ, đồng hồ, máy tính,
  danh sách, kiểm tra biểu mẫu và chuyển chủ đề Sáng / Tối.
- **Bài hiệu ứng và biểu mẫu trình bày (ex20, ex23, ex24):** kỹ thuật CSS filter/SVG, thư viện
  ảnh hover-zoom và bảng giá ba gói.

Mỗi bài là một thư mục độc lập, chạy được ngay bằng cách mở `index.html`, không cần build và
không dùng thư viện ngoài. Các mục "Cài đặt", "Cách chạy" và "Tác giả / Liên hệ" bên dưới mô
tả cách sử dụng toàn bộ repo.

## Cấu trúc thư mục

```text
cse122-2551261024/
├── package.json         # Metadata + script `npm run serve` chạy máy chủ tĩnh
├── screenshots/         # Ảnh chụp giao diện thực tế của từng bài (ex01 - ex24)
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
└── ex24/                # Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)
    ├── index.html       # Ba thẻ .goi, gói giữa mang thêm class .hot
    └── css/style.css    # repeat(3, 1fr), translateY(-10px), nút thẳng hàng đáy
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

**Mô tả.** Khung `.dong-ho` nền `#000000`, bo góc 12px, chứa 8 thẻ `<img>`: 6 ảnh chữ số
`images/00.gif` … `images/09.gif` cho giờ – phút – giây và 2 ảnh `images/haicham.gif`
làm dấu hai chấm nhấp nháy (`@keyframes nhap-nhay`, chu kỳ 1s). Bên dưới là thẻ
`.card-loi-chao` chứa `<h1 class="loi-chao" id="loi-chao">` đổi câu chào theo giờ hệ thống.

**Cách hoạt động.** Mỗi giây, hàm `capNhatDongHo()` đọc `new Date()` rồi tách từng cặp chữ số
theo đúng công thức đề yêu cầu:

```js
hangChuc   = Math.floor(giaTri / 10);  // 22 -> 2
hangDonVi  = giaTri % 10;              // 22 -> 2
```

Lần cập nhật đầu tiên được căn đúng mốc giây kế tiếp bằng
`1000 - (Date.now() % 1000)`, sau đó mới lặp bằng `setInterval(…, 1000)`, nên đồng hồ không bị
trôi giây về lâu dài.

**Ba lời chào** đúng đặc tả, mỗi câu đều kết thúc bằng dấu chấm than: trước 12h là
"Chào buổi sáng!", 12h đến trước 18h là "Chào buổi chiều!", còn lại là "Chào buổi tối!".
Chuỗi mặc định viết sẵn trong HTML cũng có dấu `!` để trang trông giống kết quả ngay cả trước
khi JavaScript chạy.

**Dự phòng khi thiếu ảnh.** Mỗi thẻ `<img>` được gắn listener `error`; nếu ảnh GIF không tải
được, khung đồng hồ thêm class `.mat-anh` và CSS chuyển sang hiển thị `<span class="du-phong">`
chứa giờ dạng chữ `22:48:51` màu đỏ trên nền đen. Trang vì thế vẫn dùng được khi thiếu tài
nguyên.

Vùng `role="timer"` cũng cập nhật `aria-label` dạng `Đồng hồ số 22:48:51` để trình đọc màn
hình nắm được giờ.


## Bài 14 — 6 Kỳ quan Thiên nhiên Việt Nam

Giao diện được kết xuất từ mảng dữ liệu `WONDER_DATA` trong `js/script.js`:
Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long,
Động Phong Nha.

Header nền `#2E7D32` chữ vàng `#FFEB3B` căn giữa, đoạn dẫn nhập in nghiêng `#1B5E20`
có đường kẻ chân, lưới CSS Grid 3 cột × 2 hàng (khe 18px), thẻ viền `1px solid #e6e6e6`
bo góc 8px, ảnh cao 150px dùng `object-fit: cover` kèm viền chân `3px solid #2E7D32`.
Ở chế độ tối, tiêu đề thẻ chuyển sang `#81c784` để giữ tương phản trên nền `#1b2a1c`.

## Bài 15 — Máy tính bỏ túi

![Giao diện bài 15](screenshots/ex15.png)

Bàn phím là lưới CSS Grid `repeat(4, 1fr)` gồm **20 nút xếp đúng 4 cột × 5 hàng**: hàng cuối
là `0`, `.`, `%`, `=`. Nhóm phép tính đủ bảy nút `+ − × ÷ % ( )` theo đặc tả, tất cả mang
class `.nut--phep` và `data-key` riêng. Màn hình `.man-hinh` nền `#022c22`, chữ `#4ade80`,
phông monospace, căn phải, gồm hai dòng: `.phep-tinh` (biểu thức đang nhập) và `.ket-qua`
(kết quả, cỡ chữ 34px). Ba màu chính lấy đúng mã đề bài: `--chu-xanh: #4ade80`,
`--nut-phep: #0d6efd`, `--nut-xoa: #dc2626`.

`js/script.js` tự viết bộ tính biểu thức theo quy tắc ưu tiên (nhân/chia trước, cộng/trừ sau)
thay vì dùng `eval`, nên `12 + 8 × 3` cho ra `36`, `(7 + 3) × 2` cho ra `20` và `10 % 3` cho ra `1`.
Danh sách phím không gõ cứng mà suy ra từ chính lưới nút:

```js
const danhSachPhim = cacNut.map((nut) => nut.dataset.key);
const cacPhep = "+-×÷%".split("").filter((kyTu) => danhSachPhim.includes(kyTu));
const nutTheoPhim = cacNut.reduce((banDo, nut) => banDo.set(nut.dataset.key, nut), new Map());
```

Nhờ đó thêm một nút vào HTML là phím đó có ngay cả trên bàn phím vật lý.

| Cách nhập | Phím |
| --- | --- |
| Chuột | Bấm trực tiếp vào nút trên lưới |
| Số và phép tính | `0-9`, `.`, `+`, `-`, `*`, `/`, `%`, `(`, `)` |
| Tính kết quả | `Enter` hoặc `=` |
| Xóa tất cả | `Esc` hoặc `Delete` |
| Xóa một ký tự | `Backspace` |

Mỗi lần bấm, vùng `role="status"` sẽ thông báo cho trình đọc màn hình
("Đã nhấn 7", "Kết quả là 36", "Biểu thức không hợp lệ"). Hai lớp ẩn trực quan
`.thong-bao` và `.an-bia` dùng chung một khối CSS duy nhất.

## Bài 16 — Quản lý danh sách việc cần làm

![Giao diện bài 16](screenshots/ex16.png)

Danh sách được giữ trong mảng `danhSach` (`{ id, ten, hoanThanh }`) và mỗi lần thay đổi,
`js/script.js` dựng lại `<li>` bằng DOM API — không dùng `innerHTML` với chuỗi. Trang dùng
`<main class="ung-dung">` cho toàn bộ ứng dụng và `<footer class="ung-dung__chan">` cho dòng
đếm ở đáy thẻ.

| Thao tác | Cách thực hiện |
| --- | --- |
| Thêm việc | Gõ vào ô nhập rồi bấm **Thêm** hoặc phím `Enter`; ô trống bị chặn và báo lỗi đỏ |
| Đánh dấu hoàn thành | Bấm ô kiểm `.o-kiem` hoặc cả dòng → thêm class `done`, chữ gạch ngang `#9ca3af` |
| Xoá việc | Bấm nút **Xoá** (`#fde2e2` / `#b91c1c`) → phần tử bị loại khỏi mảng và khỏi DOM |
| Đếm việc còn lại | `<footer>` luôn hiển thị đúng mẫu "Còn X việc chưa hoàn thành", kể cả khi X = 0 |

Ba điểm xử lý thêm so với bản đầu:

- **Ô kiểm vẽ lại theo thiết kế** — `appearance: none`, khung vuông bo góc 6px, dấu tích màu
  trắng khi chọn, không dùng ô mặc định của trình duyệt.
- **Giữ tiêu điểm bàn phím** — `veDanhSach()` ghi lại ô đang nhận focus trước khi
  `replaceChildren()`, rồi khôi phục sau khi vẽ; nếu dòng đó bị xoá thì tiêu điểm chuyển về ô nhập.
- **Lưu trữ cục bộ** — mảng công việc được ghi vào `localStorage` sau mỗi thao tác và nạp lại
  khi mở trang, nên tải lại không mất danh sách.

Khung ứng dụng `.ung-dung` rộng 600px, nền trắng, bo góc 12px, shadow `0 14px 34px rgba(0,0,0,0.1)`;
header `.tieu-de` nền `#6d28d9` chữ trắng, padding `18px 24px`.

![Báo lỗi khi ô nhập trống](screenshots/ex16-trong.png)

## Bài 17 — Kiểm tra dữ liệu biểu mẫu

Form `Đăng ký tài khoản` nằm trong `<main class="page">`, gồm 4 trường đều mang
`required` và `aria-required="true"`. `js/script.js` dựng bảng quy tắc `rules`, mỗi quy tắc trả
về `null` khi hợp lệ hoặc chuỗi mô tả lỗi khi sai. Form đặt `novalidate` để trình duyệt không
tự báo lỗi, toàn bộ phản hồi do JavaScript điều khiển. Tên class, tên biến và thuộc tính `id`
dùng tiếng Anh (`form-card`, `field`, `message`, `status`, `rules`, `validate`) cho dễ đọc.

| Trường | Quy tắc |
| --- | --- |
| Họ và tên | Không trống, tối thiểu 2 ký tự |
| Email | Có `@` và phần tên miền hợp lệ theo biểu thức chính quy |
| Mật khẩu | Tối thiểu 6 ký tự |
| Xác nhận mật khẩu | Không trống, khớp chính xác với ô Mật khẩu |

Ô hợp lệ nhận class `valid` (viền `#16a34a`), ô sai nhận class `invalid` (viền `#dc2626`,
nền `#fef2f2`); dòng `.message` bên dưới hiển thị `✓ Hợp lệ` hoặc `✗ <mô tả lỗi>`.

Việc kiểm tra chạy ở ba thời điểm: khi gõ (`input`), khi rời ô (`blur`) và khi bấm **Đăng ký**.
Nhờ mốc `blur`, một ô bỏ trống sau khi người dùng đi qua đã báo "Không được để trống" chứ không
chờ đến lúc gửi form. `aria-invalid` chỉ được gán khi ô thực sự được xét; lúc chưa xét, thuộc tính
bị gỡ hẳn thay vì đặt `false`. Hàm kiểm tra gộp dùng `reduce`:

```js
const validateForm = () => rules.reduce((isValid, field) => validate(field) && isValid, true);
```

Câu trạng thái khi gửi thành công ghi "✓ Dữ liệu hợp lệ — biểu mẫu đã sẵn sàng gửi." vì trang
không gửi request nào tới máy chủ.

| Ô báo lỗi | Ô hợp lệ |
| --- | --- |
| ![Bài 17 - các ô báo lỗi](screenshots/ex17-loi.png) | ![Bài 17 - dữ liệu hợp lệ](screenshots/ex17-hop-le.png) |

## Bài 18 — Bài viết "Bông điên điển"

Bố cục bài viết dùng `display: grid` với `grid-template-columns: 2fr 1fr` (khe 24px):
cột trái là hai đoạn văn, cột phải là ảnh `images/diendien.jpg` (600×800, `loading="lazy"`), tên đúng theo dòng
"Tài nguyên hình ảnh" của đề
bo góc 8px kèm `box-shadow`.
Chữ cái đầu của đoạn mở đầu được thả lớn bằng `p:first-of-type::first-letter`
(không dùng `float` cho cả các đoạn sau). Hộp `<aside>` "Hương vị miền Nam" viền
`2px solid #2E7D32`, nền `#f4fbf4`, tiêu đề in nghiêng, danh sách 7 món ăn chia
2 cột bằng `columns: 2`. Tiêu đề `<h1>` màu `#E65100` cỡ 30px, dòng phụ nằm trong
`<span>` với `font-size: 0.6em`, `font-weight: 400`.

## Bài 19 — Trang địa danh "Mũi Né"

Khung `.trang` là lưới `300px 1fr`. Cột trái chứa ảnh đồi cát (bo góc 8px kèm
`box-shadow`), cột phải có tiêu đề màu vàng đồng `#C9A227` cỡ 28px với `text-shadow`
và khối nội dung viền nét đứt `2px dashed #B78800`, bo góc 8px. Các địa danh
"Phan Thiết", "Mũi Né" được làm nổi bật bằng `<strong>` màu `#C62828`.

> Ghi chú: đề không kèm tệp ảnh nên hai tấm ảnh này được tạo mới — bông điên điển
> vàng rủ xuống mặt sông và đồi cát Mũi Né lúc hoàng hôn — rồi lưu đúng tên
> `images/diendien.jpg`, `images/muine.jpg` mà dòng "Tài nguyên hình ảnh" của từng bài yêu cầu.

## Bài 20 — Phòng thí nghiệm hiệu ứng ảnh (CSS3 Filter & SVG)

Cấu trúc bắt buộc của đề chỉ có `index.html`, `css/style.css`, `images/` — **không có tệp
JS**, nên 13 hiệu ứng chuyển bằng radio ẩn + selector `:checked`, hoàn toàn bằng CSS:

```css
#hf-wave:checked ~ .khung-anh .hoa-hong { filter: url(#sao); }
#hf-wave:checked ~ .thank-nut [for="hf-wave"] { background-color: #04e6fd; }
```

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

Khung `.khung-anh` nền `#1c2226`, bo góc 12px. Dòng chữ "Special For You" in nghiêng dùng
`background-image: linear-gradient(...)` + `background-clip: text` để có màu vàng ánh kim;
`@supports` bảo đảm trình duyệt không hỗ trợ vẫn hiển thị chữ màu `#ffd700`.
Mọi thay đổi chạy qua `transition` 0.45s và tắt khi người dùng chọn `prefers-reduced-motion`.

## Bài 21 — Cổng thông tin 4 vùng với CSS Grid Areas

Bốn vùng `banner`, `menu`, `main`, `qc` được khai báo bằng sơ đồ vùng, thay thế cách chia
`<frameset>` lỗi thời:

```css
.cong-thong-tin {
  display: grid;
  grid-template-columns: 200px 1fr 170px;
  grid-template-areas:
    "banner banner banner"
    "menu   main   qc";
}
```

Banner nền đỏ `#c62828` phủ lớp gradient lên ảnh `images/nen_banner.jpg`, bên trái là
`images/logo.gif`, bên cạnh là tiêu đề "Hệ thống bài tập Lập trình Web". Menu rộng 200px
chuyển sắc `#c62828 → #8e0000` với 4 liên kết, mọi `href` đều trỏ tới id có thật trong
trang. Vùng `qc` xếp hai ảnh quảng cáo `qcao1.gif`, `qcao2.gif`.
`@media (max-width: 768px)` đổi sơ đồ về `"banner" "menu" "main" "qc"` một cột.

> Tên tệp ảnh giữ nguyên theo đề, chỉ viết hoa thành chữ thường cho hợp quy tắc đặt tên của
> môn học (`Logo.gif` → `logo.gif`, `Nen_banner.jpg` → `nen_banner.jpg`, `Qcao1.gif` → `qcao1.gif`).
> Cả bốn tệp đều là ảnh
> tự tạo cho riêng bài này: `nen-banner.jpg` (1280×320) là toàn cảnh Đà Nẵng ban ngày có cầu
> Rồng, phủ lên bằng gradient đỏ `rgba(198,40,40,.9)` nên banner vẫn đỏ đúng mẫu nhưng thấy
> rõ lớp ảnh nền. Đường dẫn trong CSS viết `url("../images/nen_banner.jpg")` vì tệp
> `style.css` nằm trong thư mục `css/`.

## Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

Bảng màu khai báo một lần trong `:root` (chế độ Sáng) và được ghi đè trong `body.toi`
(chế độ Tối), không phải viết lại quy tắc chọn phần tử:

| Biến | Sáng `:root` | Tối `body.toi` |
| --- | --- | --- |
| `--nen` | `#ffffff` | `#0f172a` |
| `--chu` | `#0f172a` | `#e2e8f0` |
| `--the` | `#f1f5f9` | `#1e293b` |
| `--vien` | `#e2e8f0` | `#334155` |
| `--nhan` | `#2563eb` | `#60a5fa` |

`.thanh-dau` dùng Flexbox `justify-content: space-between`: bên trái là tiêu đề
"Chế độ Tối / Sáng", bên phải là `.cong-tat` hình viên thuốc **64px × 32px** với chấm tròn
trắng 26px trượt `translateX(32px)`. `js/script.js` có `toggleTheme()` thêm/xóa `.toi` trên
`<body>`, đồng bộ `aria-checked` và lưu lựa chọn vào `localStorage`. Mọi thuộc tính đổi màu
đều mang `transition: 0.35s` nên bảng màu tan dần chứ không giật;
`@media (prefers-reduced-motion: reduce)` tắt hiệu ứng này.

## Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

```css
.luoi-anh { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.anh { position: relative; overflow: hidden; border-radius: 12px; }
.anh img { height: 180px; object-fit: cover; transition: transform 0.45s ease; }
.anh:hover img { transform: scale(1.12); }
.lop-phu {
  position: absolute;
  inset: auto 0 0 0;
  background-image: linear-gradient(to top, rgba(0, 0, 0, 0.82), rgba(0, 0, 0, 0));
}
```

`overflow: hidden` trên khung giữ phần ảnh phóng to nằm gọn trong bo góc 12px; `.lop-phu`
chuyển sắc từ trong suốt xuống đen làm nổi tên địa danh màu trắng. Lưới rút về 2 cột ở
`≤ 900px` và 1 cột ở `≤ 600px`.

Phần đầu trang lấy nguyên văn hai dòng chữ trong ảnh mẫu: `<h1>` "Thư viện ảnh — Hiệu ứng Hover"
và dòng dẫn "Rê chuột lên ảnh để thấy hiệu ứng phóng to (zoom) và lớp phủ chú thích."

Sáu ảnh trong lưới chính là bộ ảnh kỳ quan đã nộp ở bài 11 nên giữ nguyên tên tệp
(`1-vinh-ha-long.jpg` … `6-phong-nha.jpg`), đề bài 23 không liệt kê lại từng tệp.

## Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

Mỗi thẻ `.goi` là một cột Flexbox và `.goi__danh-sach { flex: 1 }` chiếm hết phần trống, nhờ đó
ba nút "Bắt đầu", "Đăng ký ngay", "Liên hệ" nằm thẳng hàng ở đáy dù số dòng khác nhau. Gói giữa
mang thêm class `.hot`:

```css
.goi.hot {
  border: 2px solid #4f46e5;
  transform: translateY(-10px);
  box-shadow: 0 18px 34px rgba(79, 70, 229, 0.22);
}
```

`@media (max-width: 768px)` đổi `repeat(3, 1fr)` về `1fr` và bỏ `translateY` của gói Pro.

## Kỹ thuật áp dụng chung cho ex01 - ex24

- **Biến CSS**: mọi màu sắc, khoảng cách, bán kính bo góc khai báo một lần trong `:root`.
- **Bố cục hiện đại**: CSS Grid (`repeat(3, 1fr)`, `2fr 1fr`, `300px 1fr`, `span 2`)
  và Flexbox. `float` chỉ còn ở những bài đề yêu cầu rõ ảnh chạy trong lòng chữ
  (Bài 02, Bài 03, Bài 04, Bài 07).
- **Responsive**: mỗi bài có `@media (max-width: …)` tự xếp lại cột trên màn hẹp.
- **Dark mode**: mỗi bài có khối `@media (prefers-color-scheme: dark)` và đã chỉnh màu
  chữ trong chế độ tối để bảo đảm tương phản (WCAG AA).
- **Nạp trang**: bài có JavaScript đều nạp bằng
  `<script src="js/script.js" defer>` đặt trong `<head>` hoặc cuối `body`
  để không chặn quá trình dựng DOM.
- **JavaScript ES6+**: arrow function cho mọi hàm hỗ trợ và callback
  (`const createCard = (wonder) => { … }`, `.map((wonder) => createCard(wonder))`),
 DOM API (`createElement`, `textContent`, `replaceChildren`) thay vì nối chuỗi `innerHTML`.
- **Mảng hiện đại**: Bài 12 dựng danh sách bằng `map`/`filter`, Bài 13 dùng
  `flatMap`, Bài 15 suy ra bàn phím bằng `map`/`filter`/`reduce`, Bài 16 tính id kế tiếp
  bằng `reduce`, Bài 17 gộp kết quả kiểm tra bằng `reduce`.
- **Tiếp cận**: `role="timer"`, `role="status"`, `aria-live="polite"`, `aria-invalid`,
  `aria-label`, `aria-required`, nhãn ẩn `.an-bia`/`.visually-hidden`, `:focus-visible`.
- **Biểu mẫu**: ô bắt buộc đánh dấu `required` + `aria-required`; bài tự kiểm tra dữ liệu
  thêm `novalidate` để thông báo của JavaScript hiển thị được.
- **Metadata**: mọi trang đều có `<title>` và `<meta name="description">`.
- **Tệp dự án**: `.gitignore` bỏ tệp rác của hệ điều hành và thư mục build;
  `package.json` khai báo metadata cùng script `npm run serve`.

## Ảnh chụp giao diện

Chụp bằng Chrome ở chiều rộng 1280px, chế độ sáng, đúng như những gì trình duyệt hiển thị.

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

Không còn bài nào hiển thị ảnh vỡ: mọi thẻ `<img>` và mọi `background-image` trong
`ex01` - `ex24` đều trỏ tới tệp có thật trong thư mục `images/` của chính bài đó. Bài 22 và
bài 24 là hai bài không có ảnh theo đề.

## Quy ước dùng lại tệp ảnh giữa các bài

Nhiều bài dùng chung một bộ ảnh nhưng đề chỉ liệt kê tên tệp ở bài xuất hiện lần đầu. Khi đó bài
sau giữ nguyên tên và tệp ảnh của bài trước:

| Bài | Ảnh | Lấy lại từ |
| --- | --- | --- |
| Bài 11 → Bài 14 → Bài 23 | Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha | `ex11/images/1-vinh-ha-long.jpg` … `6-phong-nha.jpg` |
| Bài 5 → Bài 20 | Hoa hồng | `ex05/images/Rose.gif` → `ex20/images/hoahong.gif` |

Những ảnh chưa từng xuất hiện ở bài trước thì tự tạo và giữ đúng tên đề yêu cầu: chữ số LED
`00.gif` - `09.gif`, `haicham.gif` (bài 13); `nen.gif` (bài 12); `diendien.jpg` (bài 18);
`muine.jpg` (bài 19); `logo.gif`, `nen_banner.jpg`, `qcao1.gif`, `qcao2.gif` (bài 21).
Riêng bài 14 và bài 23 dùng lại nguyên tên đánh số `1-vinh-ha-long.jpg` … `6-phong-nha.jpg` của bài 11.

## Cài đặt (Installation)

Repo chỉ gồm tệp tĩnh nên không cần cài dependency.

```bash
git clone https://github.com/hieuncbds28/cse122-2551261024.git
cd cse122-2551261024
```

Yêu cầu duy nhất là một trình duyệt hiện đại (Chrome, Edge, Firefox). Nếu muốn chạy qua máy chủ
tĩnh thì cần Python 3 hoặc Node.js để dùng các lệnh ở mục dưới.

## Cách chạy (Usage)

- **Cách 1 (nhanh nhất):** mở trực tiếp `ex<n>/index.html` bằng trình duyệt.
- **Cách 2 (Live Server):** chuột phải vào `index.html` → *Open with Live Server*.
- **Cách 3 (máy chủ tĩnh):** chạy `npm run serve` (tương đương
  `python -m http.server 8000`) trong thư mục repo rồi mở
  `http://localhost:8000/ex16/`.

## Tác giả / Liên hệ (Author / Contact)

- **Sinh viên:** hieuncbds28
- **MSSV:** 2551261024
- **Môn học:** CSE122 — Lập trình ứng dụng Web
- **Email:** hieuncbds28@gmail.com
- **GitHub:** https://github.com/hieuncbds28/cse122-2551261024

Góp ý hoặc yêu cầu hỗ trợ có thể gửi qua email trên hoặc mở Issue trong repository.
