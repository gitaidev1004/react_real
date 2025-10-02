import './App.css'
import ParentComp1 from './components/ParentComp1';
import ParentComp2 from './components/ParentComp2';

function App() {
  return (
    <>
      <div>
        <ParentComp1 />
        <hr/>
        <ParentComp2 />
      </div>  
    </>
  )
}

export default App
