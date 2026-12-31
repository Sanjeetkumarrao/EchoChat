import {WallpaperProvider} from "./context/WallpaperContext.jsx";
import {ThemeProvider} from "./context/ThemeContext.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import ChatPage from "./pages/ChatPage.jsx";
import { Route, Routes } from "react-router";

function App() {
  return (
    <ThemeProvider>
      <WallpaperProvider>
        <Routes>
          <Route path="/" element={<ChatPage />} />
          <Route path="/auth" element={<AuthPage/>} />
        </Routes>
      </WallpaperProvider>
    </ThemeProvider>
  )
}

export default App
