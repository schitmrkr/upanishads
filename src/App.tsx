import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeView from './views/HomeView';
import LibraryView from './views/LibraryView';
import ReadView from './views/ReadView';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/library" element={<LibraryView />} />
        <Route path="/read/:id" element={<ReadView />} />
        <Route path="/read/:id/:verseId" element={<ReadView />} />
      </Routes>
    </BrowserRouter>
  );
}
