const CLIENTS = [
  'TyreRack',
  'Dunlop',
  'Buffalo Logistics',
  'Simple Moose',
  'Deta',
  'Nandos',
  'KFC',
  'Danone',
];

export default function Clients() {
  return (
    <section id="clients" className="clients">
      <div className="container">
        <div className="section-header lazy-load">
          <span className="section-tag"><i className="fas fa-handshake" /> Clients</span>
          <h2 className="section-title">Trusted By</h2>
          <p className="section-subtitle">Brands that have partnered with us</p>
        </div>
        <div className="clients-grid lazy-load">
          {CLIENTS.map((name) => (
            <div key={name} className="client-logo">
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
