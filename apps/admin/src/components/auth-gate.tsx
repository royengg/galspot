import type { PropsWithChildren } from 'react';

export function AuthGate({ children }: PropsWithChildren) {
  return (
    <div style={{ display: 'grid', minHeight: '100vh', gridTemplateColumns: '260px 1fr' }}>
      <aside
        style={{
          borderRight: '1px solid #e7d8ce',
          padding: '24px 18px',
          background: 'rgba(255, 253, 251, 0.86)',
          backdropFilter: 'blur(16px)',
        }}
      >
        <div style={{ fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c5574f' }}>
          Admin stub
        </div>
        <h1 style={{ marginBottom: 8 }}>GalSpot Console</h1>
        <p style={{ color: '#75675d', lineHeight: 1.5 }}>
          Placeholder auth gate. Real admin auth and RBAC land after the core user flows.
        </p>
      </aside>
      <main style={{ padding: 32 }}>{children}</main>
    </div>
  );
}
