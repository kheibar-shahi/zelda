import CharacterForm from "./characters/CharacterForm"
import CharacterList from "./characters/CharacterList"
import "./App.css"

function App() {
 

  return (
  <main className="zelda-app">
    <header>
      <p className="eyebrow">Hyrule Archive</p>
      <h1>Zelda-karakterer</h1>
    </header>
    <CharacterForm/>
    <CharacterList/>
  </main>
  )
}

export default App
