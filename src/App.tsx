import Sidebar from "./components/Sidebar";
import ChatPanel from  "./components/ChatPanel";
import {useState} from "react"
import SettingsDrawer from "./components/SettingsDrawer";


export default function App() {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
     <div className="h-screen flex">
      <Sidebar onOpenSettings={() => setSettingsOpen(true)}/>
      <ChatPanel/>
      <SettingsDrawer open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}

