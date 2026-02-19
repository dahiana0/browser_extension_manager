import "../stylesheets/User.css";

export const User = ({ nombre, descripcion, activo, color, imagen }) => {
  return (
    <div className={`card-container ${color}`}>

      <div className="card-top">
        {/* Espacio para tu imagen — pon la ruta en la prop "imagen" desde App.jsx */}
        <div className="icon-box">
          {imagen ? (
            <img src={imagen} alt={nombre} className="icon-img" />
          ) : (
            <div className="icon-placeholder"></div>
          )}
        </div>

        <div className="card-info">
          <span className="title">{nombre}</span>
          <p className="descripcion">{descripcion}</p>
        </div>
      </div>

      <div className="card-footer">
        <button className="remove-btn">Remove</button>
        <div className={`toggle ${activo ? "on" : "off"}`}>
          <div className="thumb"></div>
        </div>
      </div>

    </div>
  );
};