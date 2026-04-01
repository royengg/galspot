export function ModerationPage() {
  return (
    <section style={cardStyle}>
      <h2>Moderation queue</h2>
      <p>AI flags, user reports, and account-level action history will layer onto this page.</p>
    </section>
  );
}

const cardStyle = {
  borderRadius: 24,
  border: '1px solid #e7d8ce',
  background: '#fffdfb',
  padding: 24,
};
