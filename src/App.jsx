import "./App.css";
import Hero from "./components/Hero";

import Navbar from "./components/Navbar";
import Context from "./components/Context.jsx";
function App() {
  return (
    <section >
      <div>
        <Navbar />
        <Hero />
          <Context />
       
      </div>
    </section>
  );
}

export default App;
