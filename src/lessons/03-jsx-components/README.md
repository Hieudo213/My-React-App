# Bài 03 · JSX, component và props

Sau bài này bạn có thể tạo một component, dùng biểu thức JavaScript trong JSX và truyền dữ liệu từ component cha xuống component con qua props.

## Thực hành

Mở `Exercise.jsx` và làm lần lượt các bước sau.

1. Khai báo `const learnerName` với tên của bạn trong `Exercise`, rồi hiển thị tên trong lời chào bằng cú pháp `{learnerName}`. Đổi giá trị của biến để thấy chữ trên trình duyệt cập nhật.
2. Tạo component `TopicCard` nhận hai props là `title` và `description`. Cho component trả về một `<article>` chứa tiêu đề `<h3>` và mô tả `<p>`.
3. Dùng `TopicCard` hai lần trong phần **Chủ đề luyện tập**, một thẻ cho JSX và một thẻ cho props. Truyền tiêu đề và mô tả khác nhau cho mỗi thẻ.

## Tự kiểm tra

- Tên trong lời chào thay đổi khi bạn sửa `learnerName`.
- Hai thẻ dùng chung component `TopicCard` và hiển thị nội dung khác nhau.
- Khi đổi prop `title` của một thẻ, chỉ tiêu đề của thẻ đó thay đổi.
- `npm run lint` chạy thành công.

Chọn **Lời giải** trong phòng thực hành để chạy `Example.jsx`, một danh sách đọc dùng các kỹ thuật vừa học.
