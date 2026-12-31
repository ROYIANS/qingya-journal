import { Route, Routes } from 'react-router';
import { AnalyticsScripts } from './components/AnalyticsScripts';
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
      <AnalyticsScripts />
      <Routes>
        {/* Unified pure print literary magazine reader (wraps Layout with matching spread width) */}
        <Route path="/article/:id" element={<ReaderPage />} />

        {/* Standard journal index, tags, about, and 404 routes */}
        <Route
          path="/"
          element={
            <Layout>
              <StreamPage />
            </Layout>
          }
        />
        <Route
          path="/tags"
          element={
            <Layout>
              <TagsPage />
            </Layout>
          }
        />
        <Route
          path="/tags/:tag"
          element={
            <Layout>
              <TagsPage />
            </Layout>
          }
        />
        <Route
          path="/about"
          element={
            <Layout>
              <AboutPage />
            </Layout>
          }
        />
        <Route
          path="*"
          element={
            <Layout>
              <NotFoundPage />
            </Layout>
          }
        />
      </Routes>
    </JournalPreferencesProvider>
  );
}

export default App;
