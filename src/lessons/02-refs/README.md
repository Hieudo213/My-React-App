# Bài 02 · Refs trong React

`useRef(initialValue)` trả về một object có thuộc tính `.current`. React giữ cùng object qua các lần render của component. Khi bạn gán giá trị mới cho `.current`, React giữ giá trị đó cho lần đọc tiếp theo và chỉ render lại khi có lý do khác, chẳng hạn khi state thay đổi. Bài này dùng ref để truy cập DOM và lưu dữ liệu mà giao diện chưa cần hiển thị. [Tài liệu `useRef`](https://react.dev/reference/react/useRef)

## Thực hành

Chạy `npm run dev` và mở `Exercise.jsx`. State `publishedCount` đã được chuẩn bị sẵn để hiển thị tổng mỗi lần bạn bấm **Chốt tổng**.

1. Import `useRef` và khai báo `inputRef` với giá trị ban đầu `null`. Gắn `ref={inputRef}` vào `<input>` rồi gọi `inputRef.current?.focus()` trong `handleFocus`. React gán DOM node vào `.current` khi ô nhập xuất hiện và đặt lại `null` khi ô nhập bị gỡ. [Thao tác DOM bằng refs](https://react.dev/learn/manipulating-the-dom-with-refs)
2. Khai báo `countRef` với giá trị ban đầu `0`. Trong `handleRecord`, tăng `countRef.current` thêm `1` mỗi lần bấm **Ghi một lượt**.
3. Trong `handlePublish`, đọc `countRef.current` và truyền giá trị đó cho `setPublishedCount`. Giữ JSX đọc tổng từ `publishedCount`. Hai thao tác đọc và ghi ref nằm trong các hàm xử lý sự kiện.

## Tự kiểm tra

- Bấm **Focus ô nhập** và gõ ngay. Chữ xuất hiện trong ô nhập.
- Bấm **Ghi một lượt** hai lần. Tổng đã chốt vẫn là `0`. Bấm **Chốt tổng** để thấy `2`.
- Ghi thêm một lượt rồi chốt lại. Kết quả là `3`, cho thấy ref vẫn giữ giá trị qua lần render do lần chốt trước đó.

Chọn **Lời giải** trong phòng thực hành để chạy `Example.jsx`.
