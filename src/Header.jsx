import ReactLogo from "./assets/react.svg";

export default function Header() {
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
