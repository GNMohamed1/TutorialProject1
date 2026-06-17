import { createRoot } from "react-dom/client";
import "./index.css";
import Header from "./Header.jsx";
import MainContent from "./MainContent.jsx";
import Footer from "./Footer.jsx";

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
