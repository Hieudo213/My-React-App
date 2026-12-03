import { useState } from 'react'

export default function Exercise() {
  const [publishedCount, setPublishedCount] = useState(0)
  // TODO: Khai báo ref cho ô nhập và ref cho số lượt đã ghi.

  function handleFocus() {
    // TODO: Gọi focus() trên DOM node của ô nhập.
  }

  function handleRecord() {
    // TODO: Tăng số lượt đang lưu trong ref.
  }

  function handlePublish() {
    // TODO: Thay 0 bằng giá trị hiện tại của ref đếm lượt.
    setPublishedCount(0)
  }

  return (
    <div className="lab-grid">
      <section className="lab-card">
        <h3>Focus ô nhập</h3>
        <p>Đưa con trỏ vào ô nhập bằng một nút bấm.</p>
        <div className="field-row">
          <label>
            Tên của bạn
            {/* TODO: Gắn ref vào input. */}
            <input type="text" placeholder="Nhập tên" />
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
