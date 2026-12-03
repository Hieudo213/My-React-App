import { useRef, useState } from 'react'

export default function Example() {
  const inputRef = useRef(null)
  const countRef = useRef(0)
  const [publishedCount, setPublishedCount] = useState(0)

  function handleFocus() {
    inputRef.current?.focus()
  }

  function handleRecord() {
    countRef.current += 1
  }

  function handlePublish() {
    setPublishedCount(countRef.current)
  }

  return (
    <div className="lab-grid">
      <section className="lab-card">
        <h3>Focus ô nhập</h3>
        <p>Đưa con trỏ vào ô nhập bằng một nút bấm.</p>
        <div className="field-row">
          <label>
            Tên của bạn
            <input ref={inputRef} type="text" placeholder="Nhập tên" />
          </label>
          <button className="lab-button" type="button" onClick={handleFocus}>Focus ô nhập</button>
        </div>
      </section>

      <section className="lab-card">
        <div className="lab-card-row">
          <div>
            <h3>Ghi lượt và chốt tổng</h3>
            <p>Ghi vài lượt, rồi chốt để cập nhật số hiển thị.</p>
          </div>
          <div className="count-display">
            <span id="published-count-label">Tổng đã chốt</span>
            <output aria-labelledby="published-count-label">{publishedCount}</output>
          </div>
        </div>
        <div className="lab-actions">
          <button className="lab-button" type="button" onClick={handleRecord}>Ghi một lượt</button>
          <button className="lab-button lab-button-primary" type="button" onClick={handlePublish}>Chốt tổng</button>
        </div>
      </section>
    </div>
  )
}
