export function VerificationPage() {
  return (
    <section style={cardStyle}>
      <h2>Verification queue</h2>
      <p>Pending live-camera checks, low-confidence matches, and manual review cases will show up here.</p>
    </section>
  );
}

const cardStyle = {
  borderRadius: 24,
  border: '1px solid #e7d8ce',
  background: '#fffdfb',
  padding: 24,
};
