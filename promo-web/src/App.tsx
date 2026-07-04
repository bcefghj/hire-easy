import { Routes, Route } from 'react-router-dom'
import Landing from './landing/Landing'
import DemoShell from './demo/DemoShell'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/demo/*" element={<DemoShell />} />
    </Routes>
  )
}
