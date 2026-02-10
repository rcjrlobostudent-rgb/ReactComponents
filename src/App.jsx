import Header from './Header';
import Box from './Box';
import './App.css';

function App() {
  const userInfo = {
    surname: "Reden Lobo Jr", 
    subjectCode: "CPEITEL" 
  };

  return (
    <div className="app-container">
      <Header surname={userInfo.surname} />
      <Box subjectCode={userInfo.subjectCode} />
    </div>
  );
}

export default App;