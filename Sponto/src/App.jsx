import React from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Pages/Home"
import Partner from "./Pages/Partner"
import PartnerRegistration from "./Pages/PartnerRegistration"
import Services from "./Pages/Services"
import Blog from "./Pages/Blog"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/partner" element={<Partner />} />
        <Route path="/partner/register" element={<PartnerRegistration />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
