import { css } from '../../../styled-system/css';
import { AppContainer } from '../../components/AppContainer';

export function HomePage() {
  return (
    <AppContainer>
      <div
        className={css({
          maxWidth: '900px',
          mx: 'auto',
        })}
      >
        <section>
          <div
            className={css({
              color: 'black',
              fontSize: 'md',
              mb: 12,
            })}
          >
            Mickael Zhang
          </div>

          <h1
            className={css({
              fontFamily: 'heading',
              fontSize: '5xl',
              fontWeight: 'medium',
              letterSpacing: '-0.04em',
              lineHeight: '1.1',
              maxWidth: '750px',
              mb: 2,
            })}
          >
            I build thoughtful interfaces for complex products.
          </h1>

          <p
            className={css({
              color: 'GrayText',
              fontSize: 'md',
              lineHeight: '1.8',
              maxWidth: '550px',
              mb: 6,
            })}
          >
            I'm a Senior Software Engineer interested in the intersection of
            frontend engineering, UX and product design. I enjoy tackling
            complex interaction problems and building intuitive experiences that
            make powerful tools easier to use.
          </p>
          <div
            className={css({
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            })}
          >
            <div
              className={css({
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                color: 'fg.muted',
                fontSize: 'sm',
              })}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>

              <span>London, UK</span>
            </div>
          </div>
        </section>
      </div>
    </AppContainer>
  );
}
