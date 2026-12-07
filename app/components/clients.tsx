type Client = {
  name: string;
  logo: string;
  width: number;
  height: number;
  wide?: boolean;
};

const clients: Client[] = [
  {
    name: "La Parfum Galleria",
    logo: "/clients/la-parfum-galleria.png",
    width: 850,
    height: 997,
  },
  {
    name: "Maison Milan",
    logo: "/clients/maison-milan.png",
    width: 1292,
    height: 579,
    wide: true,
  },
  {
    name: "Beauty Richal",
    logo: "/clients/beauty-richal.png",
    width: 337,
    height: 396,
  },
  {
    name: "Oud Al Salam",
    logo: "/clients/oud-al-salam.png",
    width: 464,
    height: 480,
  },
];

export function Clients() {
  return (
    <section className="clients" id="clients" aria-labelledby="clients-heading">
      <h2 id="clients-heading">Clients</h2>
      <ul className="clients-grid">
        {clients.map((client) => (
          <li
            key={client.name}
            className={
              client.wide ? "client-mark client-mark--wide" : "client-mark"
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={client.logo}
              alt={client.name}
              width={client.width}
              height={client.height}
              loading="lazy"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
