import "./App.css"
import { Header } from "./Components/Header"
import { FilterButtons } from "./Components/FilterButtons"
import { User } from "./Components/User"

import logoConsolePlus   from "./assets/logo-console-plus.svg";
import logoDevLens       from "./assets/logo-devlens.svg";
import logoDomSnapshot   from "./assets/logo-dom-snapshot.svg";
import logoGridGuides    from "./assets/logo-grid-guides.svg";
import logoJsonWizard    from "./assets/logo-json-wizard.svg";
import logoLinkChecker   from "./assets/logo-link-checker.svg";
import logoMarkupNotes   from "./assets/logo-markup-notes.svg";
import logoPalettePicker from "./assets/logo-palette-picker.svg";
import logoSpeedBoost    from "./assets/logo-speed-boost.svg";
import logoStyleSpy      from "./assets/logo-style-spy.svg";
import logoTabMasterPro  from "./assets/logo-tab-master-pro.svg";
import logoViewportBuddy from "./assets/logo-viewport-buddy.svg";

const extensions = [
  { id: 1,  nombre: "DevLens",        imagen: logoDevLens,       descripcion: "Quickly inspect page layouts and visualize element boundaries.",    activo: true,  color: "blue"   },
  { id: 2,  nombre: "StyleSpy",       imagen: logoStyleSpy,      descripcion: "Instantly analyze and copy CSS from any webpage element.",          activo: true,  color: "cyan"   },
  { id: 3,  nombre: "SpeedBoost",     imagen: logoSpeedBoost,    descripcion: "Optimizes browser resource usage to accelerate page loading.",      activo: false, color: "pink"   },
  { id: 4,  nombre: "JSONWizard",     imagen: logoJsonWizard,    descripcion: "Formats, validates, and prettifies JSON responses in-browser.",     activo: true,  color: "purple" },
  { id: 5,  nombre: "TabMaster Pro",  imagen: logoTabMasterPro,  descripcion: "Organizes browser tabs into groups and sessions.",                  activo: true,  color: "purple" },
  { id: 6,  nombre: "ViewportBuddy",  imagen: logoViewportBuddy, descripcion: "Simulates various screen resolutions directly within the browser.", activo: false, color: "blue"   },
  { id: 7,  nombre: "Markup Notes",   imagen: logoMarkupNotes,   descripcion: "Enables annotation and notes directly onto webpages.",              activo: true,  color: "cyan"   },
  { id: 8,  nombre: "GridGuides",     imagen: logoGridGuides,    descripcion: "Overlay customizable grids and alignment guides on any webpage.",   activo: false, color: "purple" },
  { id: 9,  nombre: "Palette Picker", imagen: logoPalettePicker, descripcion: "Instantly extracts color palettes from any webpage.",               activo: true,  color: "green"  },
  { id: 10, nombre: "LinkChecker",    imagen: logoLinkChecker,   descripcion: "Scans and highlights broken links on any page.",                    activo: true,  color: "pink"   },
  { id: 11, nombre: "DOM Snapshot",   imagen: logoDomSnapshot,   descripcion: "Capture and export DOM structures quickly.",                        activo: false, color: "cyan"   },
  { id: 12, nombre: "ConsolePlus",    imagen: logoConsolePlus,   descripcion: "Enhanced developer console with advanced filtering and logging.",   activo: true,  color: "green"  },
];

function App() {
  return (
    <div className="app">

      <Header />

      <main className="main">
        <div className="list-header">
          <h1>Extensions List</h1>
          <FilterButtons />
        </div>

        <div className="grid">
          {extensions.map((ext) => (
            <User
              key={ext.id}
              nombre={ext.nombre}
              descripcion={ext.descripcion}
              activo={ext.activo}
              color={ext.color}
              imagen={ext.imagen}
            />
          ))}
        </div>
      </main>

    </div>
  );
}

export default App;