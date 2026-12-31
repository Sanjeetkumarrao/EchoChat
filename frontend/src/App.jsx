import {WallpaperProvider} from "./context/WallpaperContext.jsx";
import {ThemeProvider} from "./context/ThemeContext.jsx"; 
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'

import { Button } from '@heroui/react';

function App() {
  return (
    <ThemeProvider>
      <WallpaperProvider>
        <h1>EchoChat</h1>
        <Button>
          My Button
        </Button>
          <header>
            <Show when="signed-out">
              <SignInButton mode="modal" />
              <SignUpButton mode="modal" />
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </header>
      </WallpaperProvider>
    </ThemeProvider>
  )
}

export default App
