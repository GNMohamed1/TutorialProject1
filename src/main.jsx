import { createRoot } from "react-dom/client";
import "./index.css";
import ReactLogo from "./assets/react.svg";

createRoot(document.getElementById("root")).render(
  <>
    <Page />
  </>,
);

function Page() {
  return (
    <>
      <header>
        <img src={ReactLogo} className="logo react" alt="React logo" />
      </header>

      <main>
        <h1>Reasons I'm excited to Learn React</h1>

        <ol>
          <li>To be a successful Frontend Dev</li>
          <li>To get a job High paying job</li>
          <li>Really Cool framework</li>
        </ol>
      </main>

      <footer>© 20xx Abd-Elkawy development. All rights reserved.</footer>
    </>
  );
}
