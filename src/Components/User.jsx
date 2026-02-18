import "../stylesheets/User.css";

export const User = () => {
  return (
    
 <>

  <nav className="navbar">
    <a href="#" class="navbar-brand">
      <div class="navbar-logo">⚛</div>
      <span class="navbar-title">Extensions</span>
    </a>
    <button class="navbar-settings-btn">☀</button>
  </nav>

 
  <div class="page-header">
    <h1 class="page-title">Extensions List</h1>
    <div class="filter-tabs">
      <button class="filter-tab active">All</button>
      <button class="filter-tab">Active</button>
      <button class="filter-tab">Inactive</button>
    </div>
  </div>

  <div class="extensions-grid">
    <div class="extension-card">
      <div class="card-top">
        <div class="card-icon teal">🔍</div>
        <div class="card-info">
          <div class="card-name">DevLens</div>
          <div class="card-description">Quickly inspect page layouts and visualize element boundaries.</div>
        </div>
      </div>
      
      <div class="card-bottom">
        <button class="btn-remove">Remove</button>
        <div class="toggle-wrapper">
          <input type="checkbox" class="toggle-input" id="t1" checked />
          <label class="toggle-label" for="t1"></label>
        </div>
      </div>
    </div>
 </div>
    </>
  )

}