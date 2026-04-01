export function UsersPage() {
  return (
    <section style={cardStyle}>
      <h2>Users</h2>
      <p>Search, bans, trust state, session management, and profile review will live here.</p>
    </section>
  );
}

const cardStyle = {
  borderRadius: 24,
  border: '1px solid #e7d8ce',
  background: '#fffdfb',
  padding: 24,
};
