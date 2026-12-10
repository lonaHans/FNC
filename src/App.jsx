import "./App.css";
import Hero from "./components/Hero";

import Navbar from "./components/Navbar";
import Context from "./components/Context.jsx";
import Card from "./UI/Card.jsx";
function App() {
  return (
    <section >
      <div>
        <Navbar />
        <Hero />
          <Context />
          <div className="flex gap-4" >
              <Card
                  image="https://th.bing.com/th/id/OIP.VWlboE-HCkbka9FyQFd2WgHaD4?w=202&h=181&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3S"
                  description="Business Growth"
                  content = "Lorem ipsum dolor sit, amet consectetur adipisicing elit"
                  button="Read More"
              />

              <Card
                  image="https://assets-global.website-files.com/63062129119620a44791a2eb/639b7845e9be869771e540b8_mural-blog-images.jpg"
                  description="Effiency"
                  content = "Lorem ipsum dolor sit, amet consectetur adipisicing elit"
                  button="Read More"
              />

              <Card
                  image="https://th.bing.com/th/id/OIP.VWlboE-HCkbka9FyQFd2WgHaD4?w=202&h=181&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3S"
                  description="Business Growth"
                  content = "Lorem ipsum dolor sit, amet consectetur adipisicing elit"
                  button="Read More"
              />

              <Card
                  image="https://th.bing.com/th/id/OIP.VWlboE-HCkbka9FyQFd2WgHaD4?w=202&h=181&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3S"
                  description="Business Growth"
                  content = "Lorem ipsum dolor sit, amet consectetur adipisicing elit"
                  button="Read More"
              />
          </div>
       
      </div>
    </section>
  );
}

export default App;
