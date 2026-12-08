import { Suspense, createElement, lazy } from 'react';
import type { ComponentType } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import HomePage from '@/pages/HomePage';
import { Layout } from './Layout';
import { PageFallback } from './PageFallback';

function lazyElement(loader: () => Promise<{ default: ComponentType }>) {
  const LazyPage = lazy(loader);
  return (
    <Suspense fallback={<PageFallback />}>
      {createElement(LazyPage)}
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'anggota',
        element: lazyElement(() => import('@/pages/MembersPage')),
      },
      {
        path: 'galeri',
        element: lazyElement(() => import('@/pages/GalleryPage')),
      },
    ],
  },
]);
