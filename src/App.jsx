import { Route, Routes } from "react-router"
import Footer from "./layout/Footer"
import Header from "./layout/Header"
import ContactPage from "./pages/ContactPage"
import NotFoundPage from "./pages/notFoundPage"
import AboutPage from "./pages/aboutPage"
import MainPage from "./pages/MainPage"
import './App.css'

function App() {
  

  return (
    <>
      <Header />


      <main>
        <Routes>
          <Route path="/" element={<MainPage/>}/>
          <Route path="/contacts" element={<ContactPage/>}/>
          <Route path="/about" element={<AboutPage/>}/>
          <Route path="*" element={<NotFoundPage/>}/>
        </Routes>
      </main>

      

      <Footer />
    </>
  )
}

export default App
