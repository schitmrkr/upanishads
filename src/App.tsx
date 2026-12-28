import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeView from './views/HomeView';
import ReadView from './views/ReadView';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/read/:id" element={<ReadView />} />
      </Routes>
    </BrowserRouter>
  );
}