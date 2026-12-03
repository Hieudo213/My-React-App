function ReadingCard({ title, minutes }) {
  return (
    <article className="reading-card">
      <h4>{title}</h4>
      <p>Thời gian đọc dự kiến: {minutes} phút.</p>
    </article>
  )
}

export default function Example() {
  const listName = 'Danh sách đọc cuối tuần'

  return (
    <section className="lab-card">
      <h3>{listName}</h3>
      <ReadingCard title="Nhật ký làm vườn" minutes={10} />
      <ReadingCard title="Khám phá bầu trời đêm" minutes={15} />
    </section>
  )
}
