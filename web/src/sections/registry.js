import { lazy } from 'react';

// Cliente: cada seção abaixo da dobra vira um chunk carregado sob demanda.
export const Projects = lazy(() => import('./Projects'));
export const About = lazy(() => import('./About'));
export const Stack = lazy(() => import('./Stack'));
export const Contact = lazy(() => import('./Contact'));
export const Footer = lazy(() => import('./Footer'));
