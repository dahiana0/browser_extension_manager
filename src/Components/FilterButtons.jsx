import "../stylesheets/FilterButtons.css"

export const FilterButtons = () => {
  return (
    <div className="filtros">
      <button className="filtro activo">All</button>
      <button className="filtro">Active</button>
      <button className="filtro">Inactive</button>
    </div>
  );
};