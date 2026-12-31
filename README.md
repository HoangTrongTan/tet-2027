# Web Đón Tết 2027 — Lên Kèo Cùng Bạn Thân

Trang web tương tác đón Tết 2027 thuần **HTML + CSS + JavaScript** với phong cách dễ thương, ngọt ngào dành cho hội bạn thân (rủ đi chơi, đi ăn đầu năm).

## Tính năng nổi bật

- **Icon chân dung custom siêu đáng yêu**: xuất hiện ở favicon tab trình duyệt, thanh đầu trang (chạm vào bung tim + ghé thẳng Album), thẻ chào đầu trang 1 và góc chủ vé VIP ở Trang 5.
- **Nhạc nền tích hợp & đổi bài mượt mà**: Mặc định phát `background-music-default.mp3` (*Phép Màu Tình Yêu*) và cho phép người dùng mở nút nhạc trên thanh đầu trang để chuyển sang `background-music.mp3` (*Tiêu Dao Tuyệt Nhất*), bật/tắt hoặc chỉnh âm lượng; tự động đồng bộ bài đang phát & thời điểm phát khi chuyển qua lại giữa trang chính và `rose-3d.html`.
- **Hiệu ứng tuyết rơi đa lớp** & nút bông tuyết góc trên phải để đổi 3 khung cảnh nền: *Tuyết Kem Dâu*, *Đêm Đông Lung Linh*, *Tuyết & Hoa Đào*.
- **Hiệu ứng chuyển trang bong bóng nước (Water-Bubble Curtain)**: khi chuyển giữa các trang 1–5, hàng chục bong bóng nước ánh xà cừ nổi lên, lắc nhẹ và nổ thành tia nước lấp lánh.
- **Trang 1 — Đập Heo Đất Đón Quà & Lời Chúc Năm Mới**: chạm lắc 5 lần (có vết nứt dần + câu thoại vui nhộn), vỡ ra ngẫu nhiên các món quà (trà sữa, mỳ cay, gấu bông, bánh dâu matcha, nướng tokbokki, gắp thú bông...) kèm hộp **Lời Chúc Năm Mới 2027** có thể đổi lời chúc.
- **Trang 2 (Lì Xì)**: Kiểu **Lưới 2×2 phong bao lật 3D**, có thanh chuyển đổi giao diện giữa *Bao Quà Ăn Uống* (đỏ kem) ↔ *Đặc Quyền Bạn Thân* (xanh bạc hà) + nút *Xào lại bao* có hiệu ứng đảo vị trí.
- **Trang 3 (Đi Ăn & Đi Chơi)**: Kiểu **Chồng ảnh Polaroid có băng keo washi** (hỗ trợ kéo/vuốt trái-phải hoặc bấm nút), có thanh chuyển đổi 3 tâm trạng *Ngọt Ngào* / *Ăn Sập Phố* / *Lượn Phố Tết* biến hóa màu sắc & danh sách thẻ, kèm khay xem/bỏ chọn các kèo đã chốt.
- **Trang 4 (Góc Ảnh Xinh)**: Bộ sưu tập 7 ảnh kỷ niệm siêu dễ thương với 3 kiểu hiển thị: *Sổ Dán* (scrapbook băng keo caro/pastel, thả tim bung hiệu ứng, xem phóng to Lightbox), *Thẻ Xinh* (trình chiếu ảnh có thanh filmstrip 7 ảnh & tự chạy slideshow), và *Photobooth* (dải phim 4 ô kiểu Hàn Quốc với 4 màu khung & nút tải ảnh PNG).
- **Trang 5 (Vé Hẹn Chốt Kèo)**: Kiểu **Vé Boarding Pass có đường răng cưa xé vé & dấu mộc đỏ**, tự động đồng bộ quà & kèo đã chọn từ Trang 1–3, chuyển đổi giao diện ngày/đêm, chọn *Dress-code*, mở *Lịch trình bí mật*, đóng dấu **ĐÃ CHỐT KÈO 2027**, sao chép tin nhắn, và thẻ mở **Quà Bí Mật 3D**.
- **Trang Hoa Hồng Code 3D (`rose-3d.html`)**: Ứng dụng 1 file duy nhất dùng **Three.js (ES Module CDN)** + `UnrealBloomPass`, dựng bông hoa hồng 3D bằng phương trình tham số bọc hoàn toàn bởi các dòng source code phát sáng hồng neon (`#ff2a85`) và thân/lá xanh Matrix (`#00ff66`) trên nền đen tuyền `#000000`, kèm hiệu ứng tự gõ code nở hoa, xoay/zoom `OrbitControls`, tạm dừng/nở lại và đổi kiểu code *Shader* ↔ *Lãng mạn*.
- **Trang Hộp Quà Bầu Trời Pháo Hoa 3D (`sky-box-3d.html`)**: Hoạt ảnh 3D điện ảnh 100% procedural (*"tonight the sky fits in a box"*) dùng **Three.js** + `EffectComposer` + `UnrealBloomPass` + Retro CRT Scanline shader & mặt nước phản chiếu gợn sóng theo thời gian thực; gồm hộp quà xanh cobalt chấm bi vàng + nơ ruy-băng vàng 3D tự mở nắp, 9 pháo hoa điêu khắc 3D riêng biệt, cú quay camera 180° quanh trục Y, màn kết **Golden Fibonacci-Spiral Dahlia** với ~23.500 hạt phát sáng, và **tương tác trực tiếp 3D**: chạm hộp quà để mở sớm hoặc bắn thêm 7 kiểu pháo hoa 3D bonus (có pháo hoa Trái Tim 3D) kèm hiệu ứng nảy đàn hồi & sóng nước, chạm nắp nơ vàng để tung hoa lửa + gợn sóng, chạm mặt nước tạo vòng sóng phản chiếu, kéo xoay tự do 360°, cuộn zoom và nhấp đúp đặt lại góc nhìn.
- **Trang Chân Dung Hạt Code 3D (`portrait-code-3d.html`)**: Biến ảnh chân dung `portrait.jpg` thành ~8.500–13.000 ký tự code phát sáng hội tụ xoáy 3D thành gương mặt sống động kèm dòng chữ **Chúc Mừng Năm Mới 2027** điêu khắc 3D cute có hoa đào, trái tim và ngôi sao xoay quanh; hỗ trợ tương tác đẩy/hút lò xo bằng chuột & cảm ứng, đổi 3 chế độ màu (*True Color* / *Cyber Neon* / *Matrix*), thanh chỉnh độ nét *Density*, nhập *Custom Text* tùy chỉnh, bật/tắt sọc *CRT*, ẩn giao diện bằng phím `H` và kéo thả/tải ảnh thay thế.

## Cách thay ảnh hoặc thêm món quà / nội dung

Mở file `config.js` — toàn bộ ảnh, quà heo đất, lời chúc, bao lì xì, món ăn Polaroid và vé hẹn đều được cấu hình tập trung tại đó (không hardcode trong code logic):

1. Bỏ ảnh mới vào thư mục `assets/` (ví dụ `assets/mon-moi.jpg`) hoặc dùng link ảnh trực tiếp (`https://...`).
2. Sửa đường dẫn ở trường `image` hoặc thêm một object mới vào các mảng `gifts`, `envelopes`, `items`, `timeSlots`, `dressCodes` trong `config.js`.
3. Lưu file và tải lại trang `index.html`.
