import { useState } from "react"
import "./App.css"
import { User } from "./Components/User"


export const App = () => {
  const [count , setCount] = useState(0)
  return (
    <>
  <User></User>
  
    </>
  )


}

export default App