import './App.css'
import devlensIcon from './assets/logo-devlens.svg';
import styleSpyIcon from './assets/logo-style-spy.svg';
import speedBoostIcon from './assets/logo-speed-boost.svg';
import jsonWizardIcon from './assets/logo-json-wizard.svg';
import tabMasterIcon from './assets/logo-markup-notes.svg';
import viewportBuddyIcon from './assets/logo-viewport-buddy.svg';
import markupNotesIcon from './assets/logo-markup-notes.svg';
import gridGuidesIcon from './assets/logo-grid-guides.svg';
import palettePickerIcon from './assets/logo-palette-picker.svg';
import linkCheckerIcon from './assets/logo-link-checker.svg';
import domSnapshotIcon from './assets/logo-dom-snapshot.svg';
import consolePlusIcon from './assets/logo-console-plus.svg';  

import ExtensionManager from './ExtentionManager';

const initialExtensions = [
  {
    id: 1,
    name: 'DevLens',
    description: 'Quickly inspect page layouts and visualize element boundaries.',
    icon: devlensIcon,
    isActive: true,
    color: 'bg-emerald-200'
  },
  {
    id: 2,
    name: 'StyleSpy',
    description: 'Instantly analyze and copy CSS from any webpage element.',
    icon: styleSpyIcon,
    isActive: true,
    color: 'bg-cyan-200'
  },
  {
    id: 3,
    name: 'SpeedBoost',
    description: 'Optimizes browser resource usage to accelerate page loading.',
    icon: speedBoostIcon,
    isActive: false,
    color: 'bg-pink-200'
  },
  {
    id: 4,
    name: 'JSONWizard',
    description: 'Formats, validates, and prettifies JSON responses in-browser.',
    icon: jsonWizardIcon,
    isActive: true,
    color: 'bg-purple-200'
  },
  {
    id: 5,
    name: 'TabMaster Pro',
    description: 'Organizes browser tabs into groups and sessions.',
    icon: tabMasterIcon,
    isActive: true,
    color: 'bg-indigo-200'
  },
  {
    id: 6,
    name: 'ViewportBuddy',
    description: 'Simulates various screen resolutions directly within the browser.',
    icon: viewportBuddyIcon,
    isActive: false,
    color: 'bg-blue-200'
  },
  {
    id: 7,
    name: 'Markup Notes',
    description: 'Enables annotation and notes directly onto webpages for collaborative debugging.',
    icon: markupNotesIcon,
    isActive: true,
    color: 'bg-cyan-300'
  },
  {
    id: 8,
    name: 'GridGuides',
    description: 'Overlay customizable grids and alignment guides on any webpage.',
    icon: gridGuidesIcon,
    isActive: false,
    color: 'bg-purple-300'
  },
  {
    id: 9,
    name: 'Palette Picker',
    description: 'Instantly extracts color palettes from any webpage.',
    icon: palettePickerIcon,
    isActive: true,
    color: 'bg-emerald-300'
  },
  {
    id: 10,
    name: 'LinkChecker',
    description: 'Scans and highlights broken links on any page.',
    icon: linkCheckerIcon,
    isActive: true,
    color: 'bg-orange-200'
  },
  {
    id: 11,
    name: 'DOM Snapshot',
    description: 'Capture and export DOM structures quickly.',
    icon: domSnapshotIcon,
    isActive: false,
    color: 'bg-cyan-400'
  },
  {
    id: 12,
    name: 'ConsolePlus',
    description: 'Enhanced developer console with advanced filtering and logging.',
    icon: consolePlusIcon,
    isActive: true,
    color: 'bg-lime-300'
  }
];
function App() {


  return (
    <div>
      <ExtensionManager initialExtensions={initialExtensions} />
    </div>
  )
}

export default App
