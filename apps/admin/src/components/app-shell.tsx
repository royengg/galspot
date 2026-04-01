import { NavLink } from 'react-router-dom';

import type { PropsWithChildren } from 'react';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/verification', label: 'Verification' },
  { to: '/moderation', label: 'Moderation' },
  { to: '/users', label: 'Users' },
] as const;

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <nav style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            style={({ isActive }) => ({
              padding: '10px 14px',
              borderRadius: 999,
              border: `1px solid ${isActive ? '#c5574f' : '#e7d8ce'}`,
              background: isActive ? '#f7d9d5' : '#fffdfb',
              color: isActive ? '#8e3d36' : '#1f1b18',
              fontWeight: 600,
            })}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      {children}
    </div>
  );
}
