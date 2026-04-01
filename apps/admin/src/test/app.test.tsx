import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { AppRouter } from '../app/router';
import { AppProviders } from '../providers/query-provider';

describe('admin scaffold', () => {
  it('renders the dashboard route', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppProviders>
          <AppRouter />
        </AppProviders>
      </MemoryRouter>,
    );

    expect(screen.getByText('Private beta command center')).toBeInTheDocument();
  });
});
