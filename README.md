# CSE122 — Bài tập Lập trình Web (2551261024)

Repository lưu các bài tập thực hành của môn **CSE122 — Lập trình ứng dụng Web**,
mỗi bài nằm trong một thư mục riêng đánh số `ex01`, `ex02`, ... theo thứ tự bài tập
trong giáo trình.

## Cấu trúc thư mục

```text
cse122-2551261024/
├── ex01/ ... ex12/      # Các bài đã nộp trước đó
└── ex14/                # Bài 14 — Trang chuyên đề "6 Kỳ quan Thiên nhiên Việt Nam"
    ├── index.html       # Trang chính, khai báo <link> tới css/style.css
    ├── css/style.css    # Toàn bộ CSS (biến màu, lưới, responsive, dark mode)
    ├── js/script.js     # Mảng dữ liệu + hàm kết xuất lưới kỳ quan
    └── images/          # Ảnh minh họa, tên viết thường, không dấu
```

Quy ước đặt tên: thư mục và tệp dùng **tiếng Anh, chữ thường, nối bằng dấu gạch ngang**,
không dùng tiếng Việt không dấu.

## Bài 14 — 6 Kỳ quan Thiên nhiên Việt Nam

Giao diện được kết xuất từ mảng dữ liệu `WONDER_DATA` trong `js/script.js`:

1. Vịnh Hạ Long — Quảng Ninh
2. Hang Sơn Đoòng — Quảng Bình
3. Thác Bản Giốc — Cao Bằng
4. Fansipan — Lào Cai
5. Đồng bằng sông Cửu Long — Miền Nam
6. Động Phong Nha — Quảng Bình

Yêu cầu thể hiện: header nền xanh lá `#2E7D32` chữ vàng `#FFE8B8` căn giữa, đoạn dẫn nhập in
nghiêng màu `#1B5E20` có đường kẻ chân, lưới CSS Grid 3 cột × 2 hàng (khe 18px), thẻ viền
`1px solid #e6e6e6` bo góc 8px, ảnh cao 150px dùng `object-fit: cover` kèm viền chân
`3px solid #2E7D32`.

## Cách chạy

- **Cách 1 (nhanh nhất):** mở trực tiếp `ex14/index.html` bằng trình duyệt.
- **Cách 2 (Live Server):** chuột phải vào `index.html` → *Open with Live Server*,
  hoặc chạy `python -m http.server` trong thư mục repo rồi mở
  `http://localhost:8000/ex14/`.

## Kiểm tra nhanh

| Thành phần | Đường dẫn |
| --- | --- |
| HTML | `ex14/index.html` |
| CSS | `ex14/css/style.css` |
| JavaScript | `ex14/js/script.js` |
| Ảnh | `ex14/images/` |

## Sinh viên thực hiện

- MSSV: **2551261024**
- Môn học: CSE122 — Lập trình ứng dụng Web
- Email: hieuncbds28@gmail.com
