# Web Đón Tết 2027 — Lên Kèo Cùng Bạn Thân

Trang web tương tác đón Tết 2027 thuần **HTML + CSS + JavaScript** với phong cách dễ thương, ngọt ngào dành cho hội bạn thân (rủ đi chơi, đi ăn đầu năm).

## Tính năng nổi bật

- **Hiệu ứng tuyết rơi đa lớp** & nút bông tuyết góc trên phải để đổi 3 khung cảnh nền: *Tuyết Kem Dâu*, *Đêm Đông Lung Linh*, *Tuyết & Hoa Đào*.
- **Hiệu ứng chuyển trang bong bóng nước (Water-Bubble Curtain)**: khi chuyển giữa các trang 1–4, hàng chục bong bóng nước ánh xà cừ nổi lên, lắc nhẹ và nổ thành tia nước lấp lánh.
- **Trang 1 — Đập Heo Đất Đón Quà & Lời Chúc Năm Mới**: chạm lắc 5 lần (có vết nứt dần + câu thoại vui nhộn), vỡ ra ngẫu nhiên các món quà (trà sữa, mỳ cay, gấu bông, bánh dâu matcha, nướng tokbokki, gắp thú bông...) kèm hộp **Lời Chúc Năm Mới 2027** có thể đổi lời chúc.
- **3 Trang (Trang 2 – Trang 4) với 3 kiểu hiển thị card hoàn toàn khác nhau & nhiều nút tương tác chuyển đổi giao diện**:
  1. **Trang 2 (Lì Xì)**: Kiểu **Lưới 2×2 phong bao lật 3D**, có thanh chuyển đổi giao diện giữa *Bao Quà Ăn Uống* (đỏ kem) ↔ *Đặc Quyền Bạn Thân* (xanh bạc hà) + nút *Xào lại bao* có hiệu ứng đảo vị trí.
  2. **Trang 3 (Đi Ăn & Đi Chơi)**: Kiểu **Chồng ảnh Polaroid có băng keo washi** (hỗ trợ kéo/vuốt trái-phải hoặc bấm nút), có thanh chuyển đổi 3 tâm trạng *Ngọt Ngào* / *Ăn Sập Phố* / *Lượn Phố Tết* biến hóa màu sắc & danh sách thẻ, kèm khay xem/bỏ chọn các kèo đã chốt.
  3. **Trang 4 (Vé Hẹn Chốt Kèo)**: Kiểu **Vé Boarding Pass có đường răng cưa xé vé & dấu mộc đỏ**, tự động đồng bộ quà & kèo đã chọn từ Trang 1–3, chuyển đổi giao diện ngày/đêm (*Chiều Chill 16:30* ↔ *Tối Lung Linh 19:30*), chọn *Dress-code*, mở *Lịch trình bí mật*, đóng dấu **ĐÃ CHỐT KÈO 2027** và sao chép tin nhắn gửi lại bạn thân.

## Cách thay ảnh hoặc thêm món quà / nội dung

Mở file `config.js` — toàn bộ ảnh, quà heo đất, lời chúc, bao lì xì, món ăn Polaroid và vé hẹn đều được cấu hình tập trung tại đó (không hardcode trong code logic):

1. Bỏ ảnh mới vào thư mục `assets/` (ví dụ `assets/mon-moi.jpg`) hoặc dùng link ảnh trực tiếp (`https://...`).
2. Sửa đường dẫn ở trường `image` hoặc thêm một object mới vào các mảng `gifts`, `envelopes`, `items`, `timeSlots`, `dressCodes` trong `config.js`.
3. Lưu file và tải lại trang `index.html`.
