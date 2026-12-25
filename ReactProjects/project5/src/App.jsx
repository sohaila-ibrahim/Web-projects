import Navbar from "./Components/Navbar/Navbar";
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import ContactUs from "./Components/ContactUs/ContactUs";
import Parent from "./Components/Parent/Parent";

function App() {
  return (
    <div>
      <Navbar />
      <Parent />
      <Home />
      <About />
      <ContactUs />

    </div>
  );
}

export default App;
