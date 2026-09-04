import { BrowserRouter, Route, Routes } from 'react-router';
import Home from '../../pages/Home';
import NotFound from '../../pages/NotFound';

export default function MainRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
