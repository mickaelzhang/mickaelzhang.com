import { css } from '../../../styled-system/css';
import { AppContainer } from '../../components/AppContainer';
import { Link } from '../../components/Link';
import { INSTAGRAM_URL } from '../../constants/contact';

import { photos, type Photo } from './photos';

function Photograph({ photo }: { photo: Photo }) {
  return (
    <figure className={css({ margin: 0, minWidth: 0 })}>
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        className={css({
          display: 'block',
          width: '100%',
          height: 'auto',
        })}
      />
    </figure>
  );
}

export function PhotographyPage() {
  const columns = [
    photos.filter((_, index) => index % 2 === 0),
    photos.filter((_, index) => index % 2 !== 0),
  ];

  return (
    <AppContainer>
      <div className={css({ maxWidth: '1100px', mx: 'auto' })}>
        <header className={css({ mb: { base: 10, md: 16 } })}>
          <Link
            to="/"
            className={css({
              color: 'fg.muted',
              fontSize: 'sm',
            })}
          >
            ← Mickael Zhang
          </Link>
          <h1
            className={css({
              fontFamily: 'heading',
              fontSize: '5xl',
              fontWeight: 'medium',
              letterSpacing: '-0.04em',
              lineHeight: '1.1',
              mt: 8,
              mb: 3,
            })}
          >
            Photography
          </h1>
          <p
            className={css({
              color: 'fg.muted',
              fontSize: 'md',
              lineHeight: '1.8',
            })}
          >
            I’ve always enjoyed taking photos on my phone, and I decided to buy
            my first camera back in 2024. Since then, I’ve been taking it along
            on travels and out on the street. Here are a few of my favourite
            shots from the past couple of years. You can see more on{' '}
            <Link
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </Link>
            .
          </p>
        </header>

        <section
          aria-label="Photography gallery"
          className={css({
            display: 'grid',
            gridTemplateColumns: {
              base: '1fr',
              md: 'minmax(0, 1fr) minmax(0, 1fr)',
            },
            alignItems: 'start',
            columnGap: { base: 6, md: 10 },
            rowGap: { base: 6, md: 0 },
          })}
        >
          {columns.map((column, index) => (
            <div
              key={index}
              className={css(
                {
                  display: 'flex',
                  flexDirection: 'column',
                  gap: { base: 6, md: 10 },
                },
                index === 1 ? { pt: { base: 0, md: 16 } } : undefined,
              )}
            >
              {column.map((photo) => (
                <Photograph key={photo.src} photo={photo} />
              ))}
            </div>
          ))}
        </section>
      </div>
    </AppContainer>
  );
}
