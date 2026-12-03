import { Component } from 'react'
import LifecycleDemo from './LifecycleDemo.jsx'

class Counter extends Component {
  state = { count: 0 }

  // TODO: Thêm componentDidMount để ghi giá trị ban đầu vào Console.
  // TODO: Thêm componentDidUpdate để ghi giá trị cũ và mới.
  // TODO: Thêm componentWillUnmount để ghi giá trị cuối cùng.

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

export default function Exercise() {
  return <LifecycleDemo Counter={Counter} />
}
