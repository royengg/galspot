export function DashboardPage() {
  return (
    <section style={cardStyle}>
      <p style={eyebrowStyle}>Overview</p>
      <h2 style={titleStyle}>Private beta command center</h2>
      <p style={bodyStyle}>
        This stub dashboard is where launch metrics, report queues, and verification throughput will surface.
      </p>
    </section>
  );
}

const cardStyle = {
  borderRadius: 28,
  border: '1px solid #e7d8ce',
  background: 'rgba(255, 253, 251, 0.88)',
  padding: 28,
  boxShadow: '0 20px 60px rgba(95, 53, 49, 0.08)',
};

const eyebrowStyle = {
  margin: 0,
  color: '#c5574f',
  fontSize: 12,
  letterSpacing: '0.12em',
  textTransform: 'uppercase' as const,
};

const titleStyle = {
  marginBottom: 8,
};

const bodyStyle = {
  margin: 0,
  color: '#75675d',
  lineHeight: 1.6,
};
