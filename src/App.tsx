import { TDSMobileAITProvider } from '@toss/tds-mobile-ait';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import { Question } from './pages/Question';
import Result from './pages/Result';

function App() {
  return (
    <TDSMobileAITProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/question" element={<Question />} />
          <Route path="/result/:type" element={<Result />} />
        </Routes>
      </BrowserRouter>
    </TDSMobileAITProvider>
  );
}
export default App;
