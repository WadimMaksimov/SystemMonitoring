import { createBrowserRouter } from 'react-router-dom';

import { MainLayout } from '../../page/mainLayout';
import { AuthPage } from '../../page/auth';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <AuthPage />,
      },
    ],
  },
]);
