import './App.css';
import Header from "./Header";
import Todos from "./Todos";
import Footer from "./Footer";

function App() {
  let myVariable = 345;

  return (
    <div className="app-container">
      <Header />

      <main className="main-content">
        <h1 className="welcome-text">Welcome Back 👋</h1>
        <p className="sub-text">
          You have <span className="highlight">{myVariable}</span> tasks to manage today!
        </p>

        <Todos />
      </main>

      <Footer />
    </div>
  );
}

export default App;
