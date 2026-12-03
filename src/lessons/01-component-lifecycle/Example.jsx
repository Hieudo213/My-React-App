import { Component } from 'react'
import LifecycleDemo from './LifecycleDemo.jsx'

class Counter extends Component {
  state = { count: 0 }

  componentDidMount() {
    console.log('[Mount]', this.state.count)
  }

  componentDidUpdate(_prevProps, prevState) {
    console.log('[Update]', prevState.count, '→', this.state.count)
  }

  componentWillUnmount() {
    console.log('[Unmount]', this.state.count)
  }

  render() {
    return (
      <section className="lab-card">
        <h3>Bộ đếm</h3>
        <p>Giá trị: {this.state.count}</p>
        <button
          className="lab-button"
          type="button"
          onClick={() => this.setState((state) => ({ count: state.count + 1 }))}
        >
          Tăng bộ đếm
        </button>
      </section>
    )
  }
}

export default function Example() {
  return <LifecycleDemo Counter={Counter} />
}
