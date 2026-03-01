import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Layout } from './components/layout/Layout';
import { TextPromptPage } from './pages/TextPromptPage';
import { ImagePromptPage } from './pages/ImagePromptPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<TextPromptPage />} />
          <Route path="/image" element={<ImagePromptPage />} />
        </Routes>
      </Layout>
      <Toaster 
        position="bottom-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--card)',
            color: 'var(--foreground)',
            border: '1px solid var(--border)',
          },
        }}
      />
    </Router>
  );
}

export default App;
