import React from 'react'
import Comp from './Comp'
import FilterList from './FilterList'
import ApiList from './ApiList'
import Validate from './Validate'
import Carosal from './Carosal'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from './Home'
import About from './About'

const App = () => {


  return (
    <div>
      <h1>Welcome</h1>
      {/* <Comp /> */}
      {/* <FilterList /> */}
      {/* <ApiList /> */}
      {/* <Validate /> */}
      {/* <Carosal /> */}

      <BrowserRouter>
        <header style={{ padding: "10px", background: "#ccc" }}>
          <nav>
            <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
            <Link to="/about">About</Link>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>

      </BrowserRouter>
    </div>
  )
}

export default App
