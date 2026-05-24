# PayPoint Premium HTML Dashboard

Phiên bản HTML/CSS/JS nâng cấp giao diện cho merchant dashboard.

## Cách chạy

Mở trực tiếp `index.html` hoặc dùng local server:

```bash
python3 -m http.server 8080
```

Sau đó truy cập `http://localhost:8080`.

## Cập nhật v2

- Bổ sung nút bật/tắt Dark mode / Light mode trên tất cả page.
- Lưu theme bằng `localStorage`.
- Fix lỗi tràn bảng ở các page có nhiều cột như Payin, Payout, Receiver Management.
- Fix responsive cho form filter, tab, topbar và Account Information.
- Giữ nguyên nội dung/data của các màn hình gốc.
