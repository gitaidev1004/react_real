import './App.css';
import Parent from './components/Parent'

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>부모 / 자식 간 props 전달</h1>
      </header>
      <main className="main">
        <Parent />
      </main>
    </div>
  );
}

export default App;
