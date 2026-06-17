import { createRoot } from "react-dom/client";
import "./index.css";
import ReactLogo from "./assets/react.svg";

function Header() {
  return (
    <header className="navbar">
      <img src={ReactLogo} className="logo" alt="React logo" />

      <nav>
        <ul className="nav-items">
          <li>Pricing</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
}

function MainContent() {
  return (
    <main>
      <h1>Reasons I'm excited to Learn React</h1>

      <ol>
        <li>To be a successful Frontend Dev</li>
        <li>To get a job High paying job</li>
        <li>Really Cool framework</li>
      </ol>
    </main>
  );
}

function Footer() {
  return <footer>© 20xx Abd-Elkawy development. All rights reserved.</footer>;
}

function Page() {
  return (
    <>
      <Header />
      <MainContent />
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <>
    <Page />
  </>,
);
