import "../stylesheets/Heder.css";

export const Header = () => {
  return (
    <header className="header">
      <div className="header-logo">
        <div className="logo-icon"></div>
        <span>Extensions</span>
      </div>
      <button className="header-settings">⚙</button>
    </header>
  );
};