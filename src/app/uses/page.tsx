import type { Metadata } from 'next';
import Typography from '@/components/Typography';

export const metadata: Metadata = {
  title: 'Uses',
  description: 'Hardware, software and work station Michinobu Nishimoto uses',
};

export default function UsesPage() {
  return (
    <div>
      <Typography variant="headline" component="h1" margin={[0, 0, '4rem', 0]}>
        Uses
      </Typography>
      <Typography variant="body" component="p">
        What I use for work, creative something. Inspired from{' '}
        <a
          href="https://wesbos.com/uses"
          target="_blank"
          className="underline hover:decoration-transparent transition-colors duration-300"
          rel="noopener"
        >
          Wes Bos Uses page
        </a>
        .
      </Typography>

      <section>
        <Typography
          variant="subHeadline"
          component="h2"
          color="rgba(var(--secondary), 1.0)"
          margin={['4rem', 0, '1rem', 0]}
        >
          Hardware
        </Typography>
        <ul className="list-disc pl-5">
          <li>
            <Typography variant="body">Mac Mini (Apple, M4 2024) for work in my home</Typography>
          </li>
          <li>
            <Typography variant="body">Desktop PC mostly for gaming;</Typography>
            <ul className="list-[circle] pl-5">
              <li>
                <Typography variant="body">OS: Windows11</Typography>
              </li>
              <li>
                <Typography variant="body">CPU: Intel Core i5-12600K</Typography>
              </li>
              <li>
                <Typography variant="body">GPU: GeForce RTX 3080</Typography>
              </li>
              <li>
                <Typography variant="body">RAM: 32GB</Typography>
              </li>
              <li>
                <Typography variant="body">SSD (M.2): 1TB</Typography>
              </li>
              <li>
                <Typography variant="body">CASE: Fractal Design Torrent Nano</Typography>
              </li>
            </ul>
          </li>
          <li>
            <Typography variant="body">iPad mini (6th Gen)</Typography>
          </li>
          <li>
            <Typography variant="body">iPhone 13 mini</Typography>
          </li>
        </ul>
      </section>

      <section>
        <Typography
          variant="subHeadline"
          component="h2"
          color="rgba(var(--secondary), 1.0)"
          margin={['2rem', 0, '1rem', 0]}
        >
          Software
        </Typography>
        <ul className="list-disc pl-5">
          <li>
            <Typography variant="body">Visual Studio Code (Mainly using)</Typography>
          </li>
          <li>
            <Typography variant="body">neovim (Learning vim)</Typography>
          </li>
          <li>
            <Typography variant="body">Chrome</Typography>
          </li>
          <li>
            <Typography variant="body">bitwarden</Typography>
          </li>
          <li>
            <Typography variant="body">Figma</Typography>
          </li>
        </ul>
      </section>

      <section>
        <Typography
          variant="subHeadline"
          component="h2"
          color="rgba(var(--secondary), 1.0)"
          margin={['2rem', 0, '1rem', 0]}
        >
          Work Station
        </Typography>
        <ul className="list-disc pl-5">
          <li>
            <Typography variant="body">Progressive Desk (Standing Desk)</Typography>
          </li>
          <li>
            <Typography variant="body">Logitech G703 Mouse</Typography>
          </li>
          <li>
            <Typography variant="body">Shure SM7B</Typography>
          </li>
          <li>
            <Typography variant="body">Sony WH-CH700N</Typography>
          </li>
          <li>
            <Typography variant="body">
              Custom Build Mechanical Keyboard: &nbsp;
              <a
                href="https://github.com/foostan/crkbd/blob/755ab698ffe4911fcdf7b206d085c26efee2f182/docs/corne-cherry/v3/buildguide_en.md"
                target="_blank"
                className="underline hover:decoration-transparent transition-colors duration-300"
                rel="noopener"
              >
                Corne keyboard v3
              </a>
            </Typography>
          </li>
        </ul>
      </section>
    </div>
  );
}
