export default function Exercise() {
  return (
    <div className="lab-grid">
      <section className="lab-card">
        {/* TODO: Hiển thị learnerName trong lời chào. */}
        <h3>Xin chào!</h3>
      </section>

      <section className="lab-card" aria-labelledby="practice-heading">
        <h3 id="practice-heading">Chủ đề luyện tập</h3>
        {/* TODO: Thay đoạn văn bên dưới bằng hai TopicCard với props khác nhau. */}
        <p>Thêm một thẻ về JSX và một thẻ về props.</p>
      </section>
    </div>
  )
}
