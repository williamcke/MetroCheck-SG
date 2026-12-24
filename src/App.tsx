import { BrowserRouter, Routes, Route } from "react-router"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import About from "./pages/About"

export function App() {
  return (
    <div className="min-h-dvh min-w-dvh">
      <BrowserRouter>
        <Navbar />
        <div className="container m-auto">
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/about" element={<About />}></Route>
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  )
}

export default App
