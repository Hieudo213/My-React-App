import { useState } from 'react'
import { lessons } from './lessons/catalog.js'
import './studio.css'

function App() {
  const [lessonId, setLessonId] = useState('02')
  const [mode, setMode] = useState('exercise')
  const lesson = lessons.find(({ id }) => id === lessonId)
  const isExample = mode === 'example'
  const Preview = isExample ? lesson.Example : lesson.Exercise
  const fileName = isExample ? 'Example.jsx' : 'Exercise.jsx'

  function selectLesson(id) {
    setLessonId(id)
    setMode('exercise')
  }

  return (
    <div className="studio">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">{'{ }'}</span>
          <span>React Studio</span>
        </div>

        <nav className="lesson-nav" aria-label="Danh sách bài học">
          <p className="nav-label">Bài học</p>
          {lessons.map(({ id, title, subtitle }) => (
            <button
              key={id}
              type="button"
              className="lesson-link"
              aria-current={id === lessonId ? 'page' : undefined}
              onClick={() => selectLesson(id)}
            >
              <span className="lesson-number">{id}</span>
              <span><strong>{title}</strong><small>{subtitle}</small></span>
            </button>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <p>Bài học <span aria-hidden="true">/</span> {lesson.title}</p>
          <a href={lesson.reference} target="_blank" rel="noreferrer">Tài liệu React <span aria-hidden="true">↗</span></a>
        </header>

        <div className="content">
          <header className="lesson-hero">
            <div>
              <p className="lesson-kicker">Bài {lesson.id} <span aria-hidden="true">·</span> {lesson.category}</p>
              <h1>{lesson.title}<span>.</span></h1>
              <p className="lesson-summary">{lesson.summary}</p>
            </div>
            <div className="lesson-illustration" aria-label={lesson.diagram.join(' → ')} role="img">
              <div className="diagram-orbit" aria-hidden="true" />
              <span className="diagram-node diagram-node-start" aria-hidden="true">{lesson.diagram[0]}</span>
              <span className="diagram-node diagram-node-end" aria-hidden="true">{lesson.diagram[1]}</span>
              <span className="diagram-connector" aria-hidden="true" />
              <span className="diagram-spark" aria-hidden="true">✦</span>
            </div>
          </header>

          <div className="lesson-layout">
            <section className="workbench" aria-labelledby="workbench-title">
              <div className="workbench-bar">
                <h2 id="workbench-title">Phòng thực hành</h2>
                <div className="mode-switch" role="group" aria-label="Chế độ thực hành">
                  <button type="button" aria-pressed={!isExample} onClick={() => setMode('exercise')}>Thực hành</button>
                  <button type="button" aria-pressed={isExample} onClick={() => setMode('example')}>Lời giải</button>
                </div>
              </div>
              <div className="workbench-content">
                <Preview key={`${lesson.id}-${mode}`} />
              </div>
            </section>

            <aside className="lesson-notes" aria-label="Hướng dẫn bài học">
              <section className="notes-card">
                <h2>Việc cần làm</h2>
                <ol className="steps">
                  {lesson.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </section>
              <section className="source-card">
                <h2>File {isExample ? 'lời giải' : 'thực hành'}</h2>
                <code>{`src/lessons/${lesson.folder}/${fileName}`}</code>
                <p>{isExample ? 'Mở file để xem cách làm.' : 'Mở file trong IDE và hoàn thành các TODO.'}</p>
              </section>
            </aside>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
