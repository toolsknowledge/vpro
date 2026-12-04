import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Demo from './Demo.jsx'
import Comp2 from './Comp2.jsx'
import Master from './Master.jsx'
import ECommerce from "./ECommerce.jsx"
import GetEx from './GetEx.jsx'
import Login from './Login.jsx'
import PutEx from './PutEx.jsx'
import DeleteEx from './DeleteEx.jsx'
import Comp1 from './Comp1.jsx'
import UseMemoHook from './useMemoHook.jsx'
import DemoEx from './DemoEx.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UseMemoHook />
  </StrictMode>,
)
