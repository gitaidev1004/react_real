import './App.css';
import StateComp1 from './components/StateComp1';
import Counter1 from './components/Counter1';
import StateComp2 from './components/StateComp2';
import StateComp3 from './components/StateComp3';

function App() {
  return (
    <div className="App">
      <StateComp1 />      <hr />
      <Counter1 />      <hr />
      <StateComp2 />      <hr />
      <StateComp3 />
    </div>
  );
}

export default App;
