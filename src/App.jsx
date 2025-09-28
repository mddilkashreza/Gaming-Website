import About from "./Components/About";
import Features from "./Components/Features";
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import Navbar from "./Components/Navbar";
import Story from "./Components/Story";
import Contact from "./Contact";

export default function App() {
  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden 
    ">
      <Navbar />
      <Hero />
      {/* Other components can be added here */}
      {/* <About /> */}
      <About />
      {/* Add more components as needed */}
      <Features />
      <Story/>
      <Contact/>
      <Footer/>
    </main>
  )
}