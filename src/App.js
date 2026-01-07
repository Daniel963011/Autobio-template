/*/import logo from './logo.svg';
import './App.css';
import Nav from './components/Nav.js';
import Promo from './components/Promo.js';
import Intro1 from './components/Intro1.js';
import Intro2 from './components/Intro2.js';
import Intro3 from './components/Intro3.js';
import Footer from './components/Footer.js';

function App() {
  return (
    <div className="App">
      <Nav />
      <Promo />
      <Intro1 />
      <Intro2 />
      <Intro3 />
      <Footer />

    </div>
  );
}

export default App;*/

import "./App.css";
import Nav from "./components/Nav";
import Promo from "./components/Promo";
import Intro1 from "./components/Intro1";
import Intro2 from "./components/Intro2";
import Intro3 from "./components/Intro3";
import Intro4 from "./components/Intro4";
import Intro5 from "./components/Intro5";
import Intro6 from "./components/Intro6";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Nav />

      <main className="container py-4">
        <Promo />

        <div className="row mt-4 g-4">
          <div className="col-md-4">
            <Intro1 />
          </div>

          <div className="col-md-4">
            <Intro2 />
          </div>

          <div className="col-md-4">
            <Intro3 />
          </div>

          <div className="col-md-4">
            <Intro4 />
          </div>

          <div className="col-md-4">
            <Intro5 />
          </div>

          <div className="col-md-4">
            <Intro6 />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;


