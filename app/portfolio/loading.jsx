export default function PortfolioLoading() {
  return (
    <section className="sec wrap top" aria-busy="true">
      <div className="skeleton line wide" />
      <div className="grid2">
        <div className="card skeleton tall" />
        <div className="card skeleton tall" />
      </div>
    </section>
  );
}
