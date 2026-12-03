# Bài 01 · Component Lifecycle

Một component mount khi được đưa vào giao diện, update khi React cập nhật nó, và unmount khi bị gỡ khỏi giao diện. Bài này dùng class component để bạn quan sát ba giai đoạn qua các phương thức React gọi. [Tài liệu React về class component](https://react.dev/reference/react/Component#adding-lifecycle-methods-to-a-class-component)

## Thực hành

Chạy `npm run dev` và chọn **Component Lifecycle** trong danh sách bài học. Mở tab Console trong DevTools và chỉnh class `Counter` trong `Exercise.jsx`. Nút hiện, gỡ và tăng bộ đếm đã được nối sẵn.

| Thao tác | Phương thức | Việc cần làm |
| --- | --- | --- |
| Bấm **Hiện bộ đếm** | `componentDidMount()` | In `[Mount]` và giá trị ban đầu từ `this.state.count`. |
| Bấm **Tăng bộ đếm** | `componentDidUpdate(prevProps, prevState)` | In `[Update]` cùng giá trị cũ từ `prevState.count` và giá trị mới từ `this.state.count`. |
| Bấm **Gỡ bộ đếm** | `componentWillUnmount()` | In `[Unmount]` và giá trị cuối cùng của bộ đếm. |

Chọn **Lời giải** trong phòng thực hành để chạy `Example.jsx`.

## Tự kiểm tra

- Hiện bộ đếm và xác nhận giá trị bắt đầu từ `0`.
- Tăng hai lần và đọc hai lần update `0 → 1` rồi `1 → 2`.
- Gỡ bộ đếm và kiểm tra log `[Unmount] 2`. Hiện lại để thấy bộ đếm mới bắt đầu từ `0`.
- Trong chế độ phát triển, `StrictMode` có thể tạo chuỗi `[Mount]`, `[Unmount]`, `[Mount]` ngay khi bạn bấm **Hiện bộ đếm**. React dùng lượt gọi thêm để kiểm tra logic dọn dẹp. [Tài liệu React về `componentDidMount`](https://react.dev/reference/react/Component#componentdidmount)

## Thử thêm

Trong `componentDidMount`, tạo một `setInterval` in `tick` mỗi giây và lưu mã timer vào một thuộc tính của instance. Gọi `clearInterval` với mã đó trong `componentWillUnmount`, rồi kiểm tra `tick` dừng khi bạn gỡ bộ đếm. Bài `useEffect` sau sẽ áp dụng ý tưởng thiết lập và dọn dẹp vào function component. [Vòng đời của Effect](https://react.dev/learn/lifecycle-of-reactive-effects)
