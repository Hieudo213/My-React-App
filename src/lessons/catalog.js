import LifecycleExercise from './01-component-lifecycle/Exercise.jsx'
import LifecycleExample from './01-component-lifecycle/Example.jsx'
import RefsExercise from './02-refs/Exercise.jsx'
import RefsExample from './02-refs/Example.jsx'
import JsxExercise from './03-jsx-components/Exercise.jsx'
import JsxExample from './03-jsx-components/Example.jsx'

export const lessons = [
  {
    id: '01',
    folder: '01-component-lifecycle',
    title: 'Component Lifecycle',
    subtitle: 'Mount, update, unmount',
    category: 'Vòng đời component',
    summary: 'Hiện, cập nhật và gỡ một bộ đếm để quan sát React gọi các phương thức vòng đời.',
    diagram: ['Mount', 'Unmount'],
    reference: 'https://react.dev/reference/react/Component#adding-lifecycle-methods-to-a-class-component',
    steps: [
      'Mở Console rồi hiện bộ đếm để quan sát lần mount.',
      'Tăng bộ đếm và ghi giá trị trước, sau mỗi lần cập nhật.',
      'Gỡ bộ đếm và ghi giá trị cuối cùng khi unmount.',
    ],
    Exercise: LifecycleExercise,
    Example: LifecycleExample,
  },
  {
    id: '02',
    folder: '02-refs',
    title: 'Refs trong React',
    subtitle: 'useRef và DOM',
    category: 'React Hooks',
    summary: 'Thử dùng useRef để focus một ô nhập và lưu giá trị qua các lần render.',
    diagram: ['useRef()', 'ref.current'],
    reference: 'https://react.dev/reference/react/useRef',
    steps: [
      'Gắn ref vào input để nút có thể focus ô nhập.',
      'Tăng giá trị trong .current mỗi lần ghi một lượt.',
      'Bấm Chốt tổng để đưa giá trị từ ref vào state.',
    ],
    Exercise: RefsExercise,
    Example: RefsExample,
  },
  {
    id: '03',
    folder: '03-jsx-components',
    title: 'JSX và Props',
    subtitle: 'Component và dữ liệu',
    category: 'Kiến thức nền',
    summary: 'Viết JSX, tách component và truyền nội dung cho từng thẻ bằng props.',
    diagram: ['<TopicCard />', '{ title }'],
    reference: 'https://react.dev/learn/passing-props-to-a-component',
    steps: [
      'Khai báo learnerName và đưa tên vào lời chào.',
      'Tạo TopicCard nhận title và description.',
      'Tái sử dụng TopicCard cho hai chủ đề khác nhau.',
    ],
    Exercise: JsxExercise,
    Example: JsxExample,
  },
]
