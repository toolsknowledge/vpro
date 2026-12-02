import { createContext } from 'react'

// STEP 1: Create the context (the "shared box" any component can read from)
const AppContext = createContext(null)

export default AppContext
