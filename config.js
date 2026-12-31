/**
 * ============================================================================
 * CẤU HÌNH TRANG WEB ĐÓN TẾT 2027 (HỘI BẠN THÂN)
 * ============================================================================
 * Bạn có thể dễ dàng thay ảnh, thêm quà, thêm món ăn hoặc sửa lời chúc ngay
 * trong file này mà không cần chỉnh sửa code logic ở app.js hay index.html!
 *
 * HƯỚNG DẪN SỬA / THÊM ẢNH:
 * - Bỏ ảnh mới vào thư mục `assets/` (ví dụ: `assets/tra-sua-moi.jpg`)
 * - Hoặc dán thẳng link ảnh online (https://...) vào trường `image`
 * - Bạn có thể thêm bao nhiêu món quà, bao lì xì, hay thẻ món ăn tùy thích!
 * ============================================================================
 */

window.TET_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. THÔNG TIN CHUNG & XƯNG HÔ (100% phong cách bạn thân siêu đáng yêu)
  // --------------------------------------------------------------------------
  meta: {
    pageTitle: "Đón Tết 2027 — Lên Kèo Cùng Bạn Thân",
    dateBadge: "01/01/2027",
    year: "2027",
    senderName: "Mình",
    receiverName: "Cạ Cứng",
    companionsLabel: "Hội bạn thân 2 đứa",
    customIconImage: "assets/custom-icon.png",
    customIconAlt: "Icon siêu đáng yêu",
    avatarGreetings: [
      "Nhìn icon là thấy xinh xỉu rồi nè!",
      "Chúc cô gái dễ thương năm 2027 luôn rạng rỡ nha!",
      "Bấm thêm phát nữa để ghé Góc Ảnh Xinh nha!",
      "10 điểm dễ thương không có nhưng luôn á!",
    ],
  },

  // --------------------------------------------------------------------------
  // 2. CẤU HÌNH NHẠC NỀN (Mặc định phát bài đầu tiên, có thể đổi bài trên web)
  // --------------------------------------------------------------------------
  music: {
    defaultTrackId: "default",
    defaultVolume: 0.45,
    autoplayOnFirstInteraction: true,
    tracks: [
      {
        id: "default",
        title: "Phép Màu Tình Yêu",
        subtitle: "爱的魔法 • Kim Sa",
        badge: "Mặc định",
        duration: "03:10",
        src: "background-music-default.mp3",
      },
      {
        id: "tieu-dao",
        title: "Tiêu Dao Tuyệt Nhất",
        subtitle: "逍遥最好 • Như Ý Cát Tường OST",
        badge: "Nhạc 2",
        duration: "03:58",
        src: "background-music.mp3",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 3. CẤU HÌNH NỀN & HIỆU ỨNG TUYẾT RƠI (Nút bông tuyết góc trên phải)
  // --------------------------------------------------------------------------
  atmospheres: [
    {
      id: "cream-snow",
      name: "Tuyết Kem Dâu",
      toast: "Đã chuyển sang: Tuyết Kem Dâu ngọt ngào",
      snowMode: "snow", // "snow" | "sparkle" | "petals"
      particleCount: 54,
    },
    {
      id: "starry-snow",
      name: "Đêm Đông Lung Linh",
      toast: "Đã chuyển sang: Đêm Đông Tuyết Lấp Lánh",
      snowMode: "sparkle",
      particleCount: 64,
    },
    {
      id: "spring-petals",
      name: "Tuyết & Hoa Đào",
      toast: "Đã chuyển sang: Tuyết Nhẹ & Cánh Hoa Đào",
      snowMode: "petals",
      particleCount: 50,
    },
  ],

  // --------------------------------------------------------------------------
  // 3. TRANG 1: ĐẬP HEO ĐẤT ĐÓN QUÀ & LỜI CHÚC NĂM MỚI
  // --------------------------------------------------------------------------
  piggyPage: {
    pillTag: "Tết Dương Lịch Vui Hết Nấc",
    title: "Đập Heo Đất\nĐón Quà 2027",
    subtitle:
      "Chạm nhẹ 5 lần để bé heo đất bung quà bất ngờ và bật mí lời chúc năm mới siêu xịn dành cho cậu nha!",
    maxShakes: 5,
    piggyImage: "assets/piggy-bank.jpg",
    piggyAlt: "Bé heo đất quàng khăn len dễ thương",
    idleHint: "Chạm vào bé heo hoặc bấm nút bên dưới để lắc nha!",
    shakeButtonText: "Lắc heo nhận quà",
    rerollButtonText: "Đập bé heo khác",
    nextPageButtonText: "Bốc Lì Xì tiếp",

    // Câu thoại vui nhộn hiện lên sau mỗi lần chạm bé heo
    tapMessages: [
      "Ấy chà, nhẹ tay thôi cậu ơi, nhột quá nè!",
      "Nghe tiếng leng keng chưa? Sắp có đồ ngon rồi đó!",
      "Lắc mạnh thêm chút nữa, quà sắp rơi ra rồi cạ cứng ơi!",
      "Còn đúng 1 cú nữa thôi là chốt quà khai xuân nè!",
      "BÙM!! Mở hộp quà Tết 2027 thôi nào!",
    ],

    // Danh sách quà RANDOM (Thêm hoặc sửa ảnh thoải mái tại đây!)
    gifts: [
      {
        id: "gift-boba",
        name: "Trà Sữa Kem Trứng Nướng",
        tag: "Đồ uống chân ái",
        image: "assets/gift-boba.jpg",
        description:
          "Tặng ngay 1 ly trà sữa full topping trân châu đường đen, chọn mức đường đá tùy ý, mình khao hết!",
        voucherNote: "Phiếu bao Trà Sữa Full Topping",
      },
      {
        id: "gift-noodles",
        name: "Mỳ Cay Nóng Hổi Tự Chọn Cấp Độ",
        tag: "Ấm bụng mùa lạnh",
        image: "assets/gift-spicy-noodles.jpg",
        description:
          "Trời se lạnh làm một nồi mỳ cay phô mai bốc khói, vừa ăn vừa xuýt xoa tám chuyện xuyên buổi luôn!",
        voucherNote: "Phiếu bao Mỳ Cay + Thêm Phô Mai",
      },
      {
        id: "gift-plushie",
        name: "Bé Gấu Bông Béo Ú Siêu Mềm",
        tag: "Quà xinh hết nấc",
        image: "assets/gift-plushie.jpg",
        description:
          "Một bé gấu bông mềm mịn cực kỳ dễ thương để ôm khi cày phim hoặc trang trí góc phòng đầu năm mới!",
        voucherNote: "Quà tặng Bé Gấu Bông Khai Xuân",
      },
      {
        id: "gift-cake",
        name: "Combo Bánh Dâu & Matcha Latte",
        tag: "Ngọt ngào cực chill",
        image: "assets/gift-cake-matcha.jpg",
        description:
          "Một chiều thong thả ngồi quán xinh đèn vàng, ăn bánh ngọt mềm mịn và chụp bộ ảnh đầu năm!",
        voucherNote: "Phiếu Cafe Bánh Ngọt + Phó Nháy",
      },
      {
        id: "gift-bbq",
        name: "Kèo Nướng Xèo Xèo & Tokbokki Phô Mai",
        tag: "Ăn sập quán luôn",
        image: "assets/hangout-bbq.jpg",
        description:
          "Bữa tiệc nướng thơm lừng kèm tokbokki phô mai kéo sợi béo ngậy, nạp năng lượng đầy bình cho năm 2027!",
        voucherNote: "Phiếu Kèo Nướng + Tokbokki",
      },
      {
        id: "gift-arcade",
        name: "Rổ Xu Gắp Thú Bông Siêu Vui",
        tag: "Chơi tới bến",
        image: "assets/hangout-arcade.jpg",
        description:
          "Tặng nguyên một rổ xu đi oanh tạc máy gắp gấu, quyết tâm gắp được ít nhất một bé mang về khoe!",
        voucherNote: "Phiếu Gắp Thú Bông Không Giới Hạn",
      },
    ],

    // Lời chúc năm mới 2027 (hiển thị kèm quà sau khi đập vỡ heo đất)
    newYearWishes: [
      "Chúc cậu năm mới 2027 luôn tươi rói, rạng rỡ, ăn mãi không tăng cân, ví tiền lúc nào cũng rủng rỉnh và mọi deadline đều trôi êm ru nha! Khi nào buồn chán nhớ ới đồng bọn đi ăn liền đó!",
      "Happy New Year 2027! Chúc bạn thân bước sang năm mới bình an, ngày nào cũng gặp toàn chuyện dễ thương, đi đâu cũng gặp đồ ăn ngon và lúc nào cũng cười tít mắt nha!",
      "Năm mới 2027 chúc cậu ngủ đủ giấc, sức khỏe dồi dào, hoàn thành hết mọi dự định xinh xắn đã ấp ủ. Chuyện hôm nay đi đâu ăn gì cứ để chiếc vé hẹn trang cuối lo hết nhé!",
      "Chúc cạ cứng năm 2027 vạn sự hanh thông, học tập và công việc đều suôn sẻ, nhan sắc thăng hạng vù vù và tụi mình sẽ có thêm thật nhiều kèo đi chơi cười đau bụng nữa!",
    ],
  },

  // --------------------------------------------------------------------------
  // 4. TRANG 2: BỐC THĂM LÌ XÌ MAY MẮN (Hiển thị kiểu Lưới 2x2 Lật 3D)
  // --------------------------------------------------------------------------
  lixiPage: {
    badgeText: "Lì Xì 2027",
    title: "Bốc Thăm Lì Xì Khai Xuân",
    subtitle:
      "Đổi bộ phong bao bên dưới rồi chạm lật 1 bao để xem lộc đầu năm siêu hời dành cho cậu nha!",
    shuffleButtonText: "Xào lại bao",
    nextPageButtonText: "Chọn Món Ăn",

    // 2 chế độ chuyển đổi giao diện & nội dung phong bao
    modes: [
      {
        id: "food-treats",
        label: "Bao Quà Ăn Uống",
        statusText: "Đang mở bộ: Phong bao Đồ Ăn & Trà Sữa",
        themeClass: "mode-crimson",
        switchThemeClass: "",
        sealIcon: "ico-boba",
        envelopes: [
          {
            id: "lx-1",
            code: "LỘC 01",
            title: "Bao Trà Sữa Full Topping",
            detail: "Chọn quán cậu thích nhất, topping ngập ly không giới hạn!",
            badge: "Nước Ngon",
          },
          {
            id: "lx-2",
            code: "LỘC 02",
            title: "Quỹ Ăn Vặt Vỉa Hè",
            detail: "Bánh tráng trộn, gà lắc, xoài chấm — đi tới đâu ăn tới đó!",
            badge: "Ăn Vặt",
          },
          {
            id: "lx-3",
            code: "LỘC 03",
            title: "Lì Xì Tiền May Mắn",
            detail: "Một tờ tiền mới cứng thơm phức lấy vía phát tài cả năm 2027!",
            badge: "Phát Tài",
          },
          {
            id: "lx-4",
            code: "LỘC 04",
            title: "Chầu Bánh Ngọt & Cà Phê",
            detail: "Tráng miệng mát lạnh ngọt lịm, nạp ngay 200% năng lượng vui vẻ!",
            badge: "Ngọt Ngào",
          },
        ],
      },
      {
        id: "bestie-perks",
        label: "Đặc Quyền Bạn Thân",
        statusText: "Đang mở bộ: Thẻ Đặc Quyền Hội Bạn Thân",
        themeClass: "mode-berry-mint",
        switchThemeClass: "theme-mint",
        sealIcon: "ico-paw",
        envelopes: [
          {
            id: "bp-1",
            code: "VIP 01",
            title: "Quyền Chọn Quán Tuyệt Đối",
            detail: "Cậu chỉ đâu tụi mình đi đó, không bao giờ có câu 'sao cũng được'!",
            badge: "Quyền Lực",
          },
          {
            id: "bp-2",
            code: "VIP 02",
            title: "Phó Nháy Có Tâm 100 Kiểu",
            detail: "Cam kết chụp ảnh kiên nhẫn, canh góc xịn tới khi nào ưng mới thôi!",
            badge: "Sống Ảo",
          },
          {
            id: "bp-3",
            code: "VIP 03",
            title: "Phiếu Cứu Đói Khẩn Cấp",
            detail: "Cứ nhắn một câu 'đói quá', mình lập tức rủ đi nạp năng lượng ngay!",
            badge: "Cứu Bồ",
          },
          {
            id: "bp-4",
            code: "VIP 04",
            title: "Thẻ Xả Stress Bất Kể Giờ",
            detail: "Hôm nào mệt hay chán cứ gọi đi lượn phố nghe nhạc tám chuyện!",
            badge: "Cạ Cứng",
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 5. TRANG 3: MENU ĐI ĂN & ĐI CHƠI (Hiển thị kiểu Chồng Ảnh Polaroid Vuốt/Lật)
  // --------------------------------------------------------------------------
  menuPage: {
    title: "Hôm Nay Mình Ăn Gì Nha?",
    subtitle:
      "Đổi tâm trạng bên dưới để biến hóa giao diện Polaroid, vuốt thẻ hoặc bấm chọn kèo cậu thích nhé!",
    skipButtonText: "Xem kèo khác",
    pickButtonText: "Chốt kèo này",
    pickedButtonText: "Đã chốt kèo!",
    nextPageButtonText: "Ghé Góc Ảnh Xinh",

    // 3 tâm trạng chuyển đổi giao diện Polaroid + danh sách ảnh/món
    moods: [
      {
        id: "sweet-chill",
        label: "Ngọt Ngào",
        themeClass: "mood-sweet",
        switchThemeClass: "",
        tapeText: "SWEET VIBES",
        items: [
          {
            id: "menu-boba",
            title: "Trà Sữa Kem Trứng Nướng",
            desc: "Quán nhỏ góc phố đèn vàng ấm áp, ngồi nhâm nhi trà sữa béo ngậy và tám chuyện đầu năm 2027.",
            image: "assets/gift-boba.jpg",
            tag: "Ngọt Ngào",
          },
          {
            id: "menu-cake",
            title: "Bánh Dâu & Matcha Latte",
            desc: "Bàn gỗ xinh xắn cạnh cửa sổ, thưởng thức bánh mềm thơm lừng rồi tranh thủ chụp bộ ảnh khai xuân.",
            image: "assets/gift-cake-matcha.jpg",
            tag: "Cafe Xinh",
          },
          {
            id: "menu-plushie",
            title: "Dạo Shop Quà & Chọn Gấu Bông",
            desc: "Lượn mấy tiệm đồ xinh ngập tràn phụ kiện đáng yêu, rinh về một món quà nhỏ mở bát năm mới.",
            image: "assets/gift-plushie.jpg",
            tag: "Dễ Thương",
          },
        ],
      },
      {
        id: "street-feast",
        label: "Ăn Sập Phố",
        themeClass: "mood-feast",
        switchThemeClass: "theme-feast",
        tapeText: "FOODIE MODE",
        items: [
          {
            id: "menu-noodles",
            title: "Mỳ Cay Nóng Hổi Phô Mai",
            desc: "Trời lạnh xì xụp nồi mỳ cay thơm lừng kèm phô mai kéo sợi, ấm bụng cực kỳ luôn!",
            image: "assets/gift-spicy-noodles.jpg",
            tag: "Ăn Sập Phố",
          },
          {
            id: "menu-bbq",
            title: "Nướng Xèo Xèo & Tokbokki",
            desc: "Kèo thịt nướng thơm phức chấm sốt đậm đà cộng thêm đĩa tokbokki phô mai béo ngậy siêu cuốn.",
            image: "assets/hangout-bbq.jpg",
            tag: "No Căng Bụng",
          },
        ],
      },
      {
        id: "festive-walk",
        label: "Lượn Phố Tết",
        themeClass: "mood-festive",
        switchThemeClass: "theme-festive",
        tapeText: "NEW YEAR 2027",
        items: [
          {
            id: "menu-evening",
            title: "Rooftop Ngắm Pháo Hoa 2027",
            desc: "Cùng nhau cầm ly ca cao nóng, đếm ngược và ngắm pháo hoa rực rỡ đầu tiên của năm 2027!",
            image: "assets/hangout-evening.jpg",
            tag: "Ngắm Pháo",
          },
          {
            id: "menu-arcade",
            title: "Đột Kích Máy Gắp Thú Bông",
            desc: "So trình gắp gấu xem ai hên hơn đầu năm, ai thua bao ly trà đào hoặc cây bánh ngọt nha!",
            image: "assets/hangout-arcade.jpg",
            tag: "Vui Hết Nấc",
          },
          {
            id: "menu-afternoon",
            title: "Dạo Phố Đèn Lồng Chụp Ảnh",
            desc: "Đi dạo con phố rực rỡ đèn lồng và tuyết nhẹ, lưu lại những tấm ảnh kỷ niệm cực xinh.",
            image: "assets/hangout-afternoon.jpg",
            tag: "Check-in",
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. TRANG 4: GÓC ẢNH XINH (Scrapbook + Thẻ Ảnh + Photobooth 4 Ô)
  // --------------------------------------------------------------------------
  galleryPage: {
    badgeText: "Album Xinh ♡",
    title: "Góc Ảnh Siêu Đáng Yêu",
    subtitle:
      "Bộ sưu tập ảnh xịn sò được dán gọn trong cuốn sổ kỷ niệm — đổi kiểu xem, thả tim hoặc ghép Photobooth 4 ô nha!",
    nextPageButtonText: "Nhận Vé Hẹn Tết 2027",
    photos: [
      {
        id: "pic-07",
        image: "assets/gallery/photo-07-portrait.jpg",
        title: "Góc Nghiêng 10 Điểm",
        caption: "Chiếc kẹp nơ nhỏ xinh, ánh mắt long lanh nhìn phát là tan chảy luôn nè!",
        tag: "Icon Chính Chủ",
        dateLabel: "FAV • 01",
        tapeStyle: "tape-pink",
        tilt: -0.8,
        featured: true,
        likes: 99,
      },
      {
        id: "pic-01",
        image: "assets/gallery/photo-01-sea-walk.jpg",
        title: "Nắng Biển & Mũ Beret",
        caption: "Dạo con đường ven biển xanh ngắt, outfit kẻ caro xếp tầng siêu cuốn!",
        tag: "Biển Xanh",
        dateLabel: "SEA • 02",
        tapeStyle: "tape-gingham",
        tilt: -2.1,
        likes: 52,
      },
      {
        id: "pic-02",
        image: "assets/gallery/photo-02-dreamy-double.jpg",
        title: "Khung Hình Mơ Màng",
        caption: "Double-exposure thơ thẩn giữa nền trời xanh và nắng hè rực rỡ.",
        tag: "Dreamy",
        dateLabel: "SKY • 03",
        tapeStyle: "tape-sky",
        tilt: 1.9,
        likes: 64,
      },
      {
        id: "pic-03",
        image: "assets/gallery/photo-03-sea-trio.jpg",
        title: "Nhân Ba Độ Đáng Yêu",
        caption: "Ba dáng pose cực lầy cực dễ thương trên cung đường biển đầy gió!",
        tag: "Cute x3",
        dateLabel: "TRIO • 04",
        tapeStyle: "tape-gingham",
        tilt: 1.6,
        likes: 73,
      },
      {
        id: "pic-05",
        image: "assets/gallery/photo-05-ootd-collage.jpg",
        title: "Daily Outfit ♡",
        caption: "Trang nhật ký OOTD mùa hè siêu chỉn chu từ mũ beret tới đôi loafers!",
        tag: "OOTD Xịn",
        dateLabel: "STYLE • 05",
        tapeStyle: "tape-pink",
        tilt: -1.7,
        likes: 88,
      },
      {
        id: "pic-04",
        image: "assets/gallery/photo-04-blue-trio.jpg",
        title: "Vibe Vàng Chanh x3",
        caption: "Phối màu xanh coban + vàng bơ + túi len xanh lá nhìn tươi rói cả khung hình!",
        tag: "Tươi Rói",
        dateLabel: "SNAP • 06",
        tapeStyle: "tape-butter",
        tilt: -1.8,
        likes: 67,
      },
      {
        id: "pic-06",
        image: "assets/gallery/photo-06-blue-bench.jpg",
        title: "Nàng Thơ Phòng Xanh",
        caption: "Ngồi chill nhẹ bên vòm xanh, áo bèo kem phối váy vàng nhẹ nhàng hết nấc.",
        tag: "Nàng Thơ",
        dateLabel: "CHILL • 07",
        tapeStyle: "tape-mint",
        tilt: 2.0,
        likes: 58,
      },
    ],
    photoboothThemes: [
      {
        id: "pink-coquette",
        label: "Hồng Kem",
        bg: "#ffe5ee",
        border: "#f6b2ca",
        ink: "#b3194c",
        sub: "#c95b7d",
        pattern: "dots",
        stamp: "SWEET MEMORY • 2027 ♡",
      },
      {
        id: "blue-gingham",
        label: "Caro Xanh",
        bg: "#e6f2ff",
        border: "#9ac3f0",
        ink: "#21508a",
        sub: "#4a78b0",
        pattern: "gingham",
        stamp: "SUMMER VIBES • 2027 ✿",
      },
      {
        id: "butter-lemon",
        label: "Vàng Bơ",
        bg: "#fff7d6",
        border: "#efd070",
        ink: "#8a5a05",
        sub: "#b07f22",
        pattern: "dots",
        stamp: "SUNNY MOOD • 2027 ★",
      },
      {
        id: "lavender-star",
        label: "Tím Mơ",
        bg: "#efeaff",
        border: "#beb0f5",
        ink: "#4b3896",
        sub: "#7462ba",
        pattern: "stars",
        stamp: "STARRY DIARY • 2027 ✦",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 7. TRANG 5: VÉ HẸN CHỐT KÈO (Hiển thị kiểu Vé Boarding Pass Có Răng Cưa & Đóng Dấu)
  // --------------------------------------------------------------------------
  ticketPage: {
    badgeText: "VÉ BẠN THÂN VIP",
    title: "Vé Hẹn Đón Năm Mới 2027",
    subtitle:
      "Chọn khung giờ & trang phục cậu thích rồi đóng dấu chốt kèo đi chơi, đi ăn cùng mình nha!",
    itineraryButtonText: "Xem lịch trình bí mật",
    stampButtonText: "Đóng dấu Chốt Kèo!",
    stampedButtonText: "Đã Đóng Dấu Chốt Kèo!",
    copyButtonText: "Sao chép tin nhắn gửi lại",

    // 2 khung giờ chuyển đổi toàn bộ màu sắc, hình banner & lịch trình của Vé
    timeSlots: [
      {
        id: "afternoon",
        label: "Chiều Chill 16:30",
        themeClass: "ticket-afternoon",
        switchThemeClass: "",
        code: "KEO-2027-01",
        timeLabel: "16:30 • 01/01/2027",
        bannerImage: "assets/hangout-afternoon.jpg",
        bannerAlt: "Khung cảnh dạo phố chiều Tết ấm áp cùng bạn thân",
        vibeTag: "Chiều nắng nhẹ • Cà phê & Ăn vặt",
        itinerary: [
          { time: "16:30", text: "Đón cậu tại điểm hẹn, tặng quà từ bé heo đất khai xuân." },
          { time: "17:15", text: "Ghé quán chốt món ăn / trà sữa cậu đã chọn ở trang Menu." },
          { time: "18:45", text: "Dạo phố đèn lồng chụp ảnh sống ảo và gắp thú bông giải trí." },
        ],
      },
      {
        id: "evening",
        label: "Tối Lung Linh 19:30",
        themeClass: "ticket-evening",
        switchThemeClass: "theme-evening",
        code: "KEO-2027-02",
        timeLabel: "19:30 • 01/01/2027",
        bannerImage: "assets/hangout-evening.jpg",
        bannerAlt: "Khung cảnh tối ngắm pháo hoa đón năm mới cùng bạn thân",
        vibeTag: "Đêm đèn lồng • Ăn ngon & Ngắm pháo",
        itinerary: [
          { time: "19:30", text: "Lên đường nhập tiệc đồ ăn nóng hổi ấm bụng đầu năm." },
          { time: "21:00", text: "Lượn phố đêm mát mẻ, mua đồ uống nóng và ghé góc chụp ảnh xinh." },
          { time: "22:30", text: "Chọn chỗ ngắm pháo hoa / đèn đường lung linh đón chào 2027!" },
        ],
      },
    ],

    // Gợi ý trang phục (thuần bạn thân, không dùng từ đồ đôi / lãng mạn)
    dressCodes: [
      { id: "sweater", label: "Áo len ấm áp", icon: "ico-sweater" },
      { id: "dress", label: "Váy xinh dạo phố", icon: "ico-ribbon" },
      { id: "hoodie", label: "Hoodie năng động", icon: "ico-star-smile" },
      { id: "tet-outfit", label: "Đồ Tết rực rỡ", icon: "ico-blossom" },
    ],
  },
};
