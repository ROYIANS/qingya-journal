import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { JournalPreferencesProvider } from './context/JournalPreferencesContext';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ReaderPage } from './pages/ReaderPage';
import { StreamPage } from './pages/StreamPage';
import { TagsPage } from './pages/TagsPage';

export function App() {
  return (
    <JournalPreferencesProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<StreamPage />} />
          <Route path="/tags" element={<TagsPage />} />
          <Route path="/tags/:tag" element={<TagsPage />} />
          <Route path="/article/:id" element={<ReaderPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </JournalPreferencesProvider>
  );
}

export default App;
