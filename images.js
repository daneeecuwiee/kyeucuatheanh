/* =====================================================================
   FILE QUẢN LÝ TOÀN BỘ ẢNH CỦA THIỆP MỜI KỶ YẾU
   Đã tự động khớp với bộ ảnh từ caprap.zip trong thư mục assets/images/
   ===================================================================== */

const IMAGES = {
  // 1. Ảnh đại diện chính (từ folder "ảnh nền")
  heroAvatar: "./assets/images/bg-1.jpg",

  // 2. Ảnh thiệp mời tự thiết kế (từ folder "ảnh thư mời")
  customCardImage: "./assets/images/card-1.jpg",

  // 3. 3 ảnh trong cuốn Sổ Kỷ Yếu (từ folder "3 ảnh sách")
  yearbookPages: [
    "./assets/images/book-1.jpg", // Trang 1
    "./assets/images/book-2.jpg", // Trang 2
    "./assets/images/book-3.jpg"  // Trang 3
  ],

  // 4. 4 ảnh Polaroid trên bàn lưu niệm (từ folder "4 poraloid")
  deskPhotos: [
    "./assets/images/polaroid-1.jpg", // Polaroid 1
    "./assets/images/polaroid-2.jpg", // Polaroid 2
    "./assets/images/polaroid-3.jpg", // Polaroid 3
    "./assets/images/polaroid-4.jpg"  // Polaroid 4
  ],

  // 5. Album 8 ảnh kỷ niệm (2 ảnh ngang ở vị trí 1 & 6 + 6 ảnh dọc)
  galleryPhotos: [
    "./assets/images/gallery-h-1.jpg", // Vị trí 1 (ngang lớn)
    "./assets/images/gallery-v-1.jpg", // Vị trí 2 (dọc)
    "./assets/images/gallery-v-2.jpg", // Vị trí 3 (dọc)
    "./assets/images/gallery-v-3.jpg", // Vị trí 4 (dọc)
    "./assets/images/gallery-v-4.jpg", // Vị trí 5 (dọc)
    "./assets/images/gallery-h-2.jpg", // Vị trí 6 (ngang lớn)
    "./assets/images/gallery-v-5.jpg", // Vị trí 7 (dọc)
    "./assets/images/gallery-v-6.jpg"  // Vị trí 8 (dọc)
  ]
};
