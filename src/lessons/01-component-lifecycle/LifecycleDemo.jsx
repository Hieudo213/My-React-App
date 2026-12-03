import { useState } from 'react'

export default function LifecycleDemo({ Counter }) {
  const [isMounted, setIsMounted] = useState(false)

  return (
    <div className="lab-grid">
      <section className="lab-card">
        <div className="lab-card-row">
          <div>
            <h3>Vòng đời của bộ đếm</h3>
            <p>Mở tab Console trong DevTools để theo dõi log.</p>
          </div>
          <span className="mount-status" role="status">{isMounted ? 'Đã mount' : 'Chưa mount'}</span>
        </div>
        <div className="lab-actions">
          <button className="lab-button lab-button-primary" type="button" onClick={() => setIsMounted((value) => !value)}>
            {isMounted ? 'Gỡ bộ đếm' : 'Hiện bộ đếm'}
          </button>
        </div>
      </section>
      {isMounted && <Counter />}
    </div>
  )
}
