import { useSearch } from '@tanstack/react-router';

import { css } from '../../../styled-system/css';
import { AppContainer } from '../../components/AppContainer';
import { BriefcaseIcon, MapPinIcon } from '../../components/icons';
import { Link } from '../../components/Link';
import {
  EMAIL_ADDRESS,
  GITHUB_URL,
  LINKEDIN_URL,
} from '../../constants/contact';

import { PhotographySectionLink } from './PhotographySectionLink';

export function HomePage() {
  const { photography } = useSearch({ from: '/' });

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
              fontWeight: 'semibold',
              mb: 12,
            })}
          >
            Mickael Zhang
          </div>

          <p
            className={css({
              fontSize: 'md',
              lineHeight: '1.8',
              maxWidth: '550px',
              mb: 6,
            })}
          >
            I'm a Software Engineer interested in the intersection of frontend
            engineering, UX, and product design. I enjoy solving complex
            interaction problems and making powerful tools easier to use.
          </p>
          <div
            className={css({
              display: 'flex',
              flexDirection: { base: 'column', md: 'row' },
              alignItems: { md: 'center' },
              flexWrap: 'wrap',
              gap: { base: 2, md: 8 },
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
              <BriefcaseIcon size={14} />
              <span>
                Currently working at{' '}
                <Link
                  href="https://userled.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={css({ fontWeight: 'semibold' })}
                >
                  Userled
                </Link>
              </span>
            </div>
            <div
              className={css({
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                color: 'fg.muted',
                fontSize: 'sm',
              })}
            >
              <MapPinIcon size={14} />

              <span>London, UK</span>
            </div>
          </div>
          <nav
            aria-label="Contact and social links"
            className={css({
              mt: 10,
            })}
          >
            <p
              className={css({
                color: 'fg.muted',
                fontSize: 'xs',
                fontWeight: 'normal',
                letterSpacing: 'wider',
                textTransform: 'uppercase',
                mb: 1,
              })}
            >
              You can find me on
            </p>
            <div
              className={css({
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 6,
              })}
            >
              <Link email={EMAIL_ADDRESS}>Email</Link>
              <Link href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                GitHub
              </Link>
              <Link
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </Link>
            </div>
          </nav>
        </section>
        {photography && (
          <section className={css({ mt: 12 })} aria-labelledby="side-quests">
            <h2
              id="side-quests"
              className={css({
                color: 'fg.muted',
                fontSize: 'xs',
                fontWeight: 'normal',
                letterSpacing: 'wider',
                textTransform: 'uppercase',
                mb: 3,
              })}
            >
              Side quests
            </h2>
            <PhotographySectionLink />
          </section>
        )}
      </div>
    </AppContainer>
  );
}
