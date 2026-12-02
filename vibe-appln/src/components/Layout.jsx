import { useContext } from 'react'
import AppContext from '../context/AppContext'
import StringDemo from './StringDemo'
import NumberDemo from './NumberDemo'
import BooleanDemo from './BooleanDemo'
import ArrayDemo from './ArrayDemo'
import ObjectDemo from './ObjectDemo'
import Summary from './Summary'

function Layout() {
  const { isDark, message } = useContext(AppContext)
  return (
    <div className={isDark ? 'ctx-app ctx-dark' : 'ctx-app'}>
      <h1>React Context API Demo</h1>
      <p className="ctx-hint">{message}</p>
      <div className="ctx-steps">
        <b>3 steps:</b> 1) createContext &rarr; 2) Provider shares value &rarr; 3) useContext reads value
      </div>
      <div className="ctx-grid">
        <StringDemo />
        <NumberDemo />
        <BooleanDemo />
        <ArrayDemo />
        <ObjectDemo />
        <Summary />
      </div>
    </div>
  )
}

export default Layout
