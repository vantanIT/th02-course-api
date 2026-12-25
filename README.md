# TH02 – Ứng dụng danh sách học liệu lấy từ REST API

## 1. Giới thiệu
Ứng dụng React Native sử dụng REST API để lấy dữ liệu bài viết từ JSONPlaceholder và hiển thị dưới dạng danh sách học liệu.

## 2. Chức năng
- Lấy dữ liệu từ REST API bằng `fetch()`.
- Hiển thị danh sách bằng `FlatList`.
- Hiển thị trạng thái đang tải dữ liệu.
- Xử lý lỗi khi kết nối API thất bại.
- Tìm kiếm học liệu theo tiêu đề hoặc nội dung mô tả.
- Tải lại dữ liệu bằng nút **Tải lại**.
- Hiển thị thông báo khi không tìm thấy kết quả.

## 3. Công nghệ sử dụng
- React Native
- Expo Snack
- JavaScript
- REST API
- React Hooks: `useState`, `useEffect`

## 4. API sử dụng
JSONPlaceholder Posts API:

https://jsonplaceholder.typicode.com/posts

Các trường dữ liệu sử dụng:
- `id`: Mã học liệu.
- `title`: Tiêu đề.
- `body`: Nội dung mô tả.

## 5. Cấu trúc dự án
```text
TH02-Course-API/
├── App.js
├── index.js
├── app.json
├── package.json
├── README.md
└── src/
    ├── api/
    │   └── coursesApi.js
    └── components/
        └── CourseCard.js
```

## 6. Cách chạy
1. Mở dự án trên Expo Snack.
2. Kết nối Internet.
3. Chạy ứng dụng trên trình duyệt hoặc Expo Go.
4. Kiểm tra danh sách, tìm kiếm, tải lại và xử lý lỗi kết nối.

## 7. Kết quả
Ứng dụng lấy dữ liệu trực tiếp từ API, hiển thị danh sách học liệu và hỗ trợ tìm kiếm, tải lại dữ liệu cũng như xử lý các trạng thái tải và lỗi.

## 8. Mã Nguồn 
https://snack.expo.dev/@vanit3010/th02-course-api
