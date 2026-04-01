import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Survey } from './pages/Survey';
import { SurveyResult } from './pages/SurveyResult';
import { DetectionMode } from './pages/DetectionMode';
import { ImageUpload } from './pages/ImageUpload';
import { Result } from './pages/Result';
import { Reports } from './pages/Reports';
import { Contact } from './pages/Contact';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'survey', Component: Survey },
      { path: 'survey/result', Component: SurveyResult },
      { path: 'mode', Component: DetectionMode },
      { path: 'upload', Component: ImageUpload },
      { path: 'result', Component: Result },
      { path: 'reports', Component: Reports },
      { path: 'contact', Component: Contact },
    ],
  },
]);
