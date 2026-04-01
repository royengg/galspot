import { BrowserRouter } from 'react-router-dom';

import { AppProviders } from '../providers/query-provider';
import './styles.css';
import { AppRouter } from './router';

export function AdminApp() {
  return (
    <BrowserRouter>
      <AppProviders>
        <AppRouter />
      </AppProviders>
    </BrowserRouter>
  );
}
