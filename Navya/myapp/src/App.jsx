import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Add from './Add'
import View from './View'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/view" element={<View />} />
        <Route path="/add" element={<Add />} />
        <Route path="/" element={<Navigate to="/view" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App