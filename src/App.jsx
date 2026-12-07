import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/pages/About";
import Projects from "./components/pages/Projects";
import Contact from "./Auth/Contact";
import Twitter from "./ProjectDetails/Twitter";
import Ecommerce from "./ProjectDetails/Ecommerce";
import WeatherApp from "./ProjectDetails/WeatherApp";
import TicTacToe from "./ProjectDetails/TicTacToe";
import TodoList from "./ProjectDetails/TodoList";
import StonePaperScissors from "./ProjectDetails/StonePaperScissors";
import WhatsApp from "./ProjectDetails/WhatsApp";

function App() {
  return (
    <Routes>
      // Navbar Routing //
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/project" element={<Projects />} />
      <Route path="/contact" element={<Contact />} />
      //Project Details Page//
      <Route path="/twitter" element={<Twitter />} />
      <Route path="/ecommerce" element={<Ecommerce />} />
      <Route path="/weatherApp" element={<WeatherApp />} />
      <Route path="/ticTacToe" element={<TicTacToe />} />
      <Route path="/todoList" element={<TodoList />} />
      <Route path="/whatsApp" element={<WhatsApp />} />
      <Route path="/stonePaperScissors" element={<StonePaperScissors />} />
    </Routes>
  );
}

export default App;
