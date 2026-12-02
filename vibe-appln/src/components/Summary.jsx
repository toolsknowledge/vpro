import { useContext } from 'react'
import AppContext from '../context/AppContext'

// Proves that ALL components see the same data (live view of everything)
function Summary() {
  const { message, count, isDark, hobbies, student } = useContext(AppContext)
  return (
    <section className="ctx-box ctx-summary">
      <h2>Live Summary (another component reading the same context)</h2>
      <pre>{JSON.stringify({ message, count, isDark, hobbies, student }, null, 2)}</pre>
    </section>
  )
}

export default Summary
