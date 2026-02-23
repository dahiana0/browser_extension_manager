import "../stylesheets/Heder.css";
import logo from "../assets/Logo.png";

export const Header = () => {
  return (
    <header className="header">
      <div className="header-logo">
        <div className="logo-box">
          <img src={logo} alt="logo" className="logo-img" />
        </div>
        <span>Extensions</span>
      </div>

      <button className="header-settings">⚙</button>
    </header>
  );
};