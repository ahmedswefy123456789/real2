import Header from "./components/header/Header";
import Hero from "./components/hero/Hero";
import './App.css'
import Companies from "./components/companies/Companies";
import Resdancies from "./components/resdancies/Resdancies";
import Value from "./components/value/Value";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";
import GetStarted from "./components/getstarted/GetStarted";
function App() {
  return (
    <div className="App">
      <div>
          <div className="white-gradient"/>
          <Header/>
          <Hero/>
      </div>
      <Companies/>
      <Resdancies/>
      <Value/>
      <Contact/>
      <GetStarted/>
      <Footer/>
    </div>
  );
}

export default App;
