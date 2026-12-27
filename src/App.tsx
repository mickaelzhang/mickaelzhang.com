
import { css } from '../styled-system/css'

function App() {
  return (
    <main
      className={css({
        minHeight: '100vh',
        bg: '#f8f7f4',
        color: '#242420',
        fontFamily: 'system-ui, sans-serif',
        px: { base: '6', md: '12' },
        py: '16',
      })}
    >
      <div
        className={css({
          maxWidth: '900px',
          mx: 'auto',
        })}
      >
        <header
          className={css({
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: '24',
          })}
        >
          <span className={css({ fontWeight: 'bold', fontSize: 'lg' })}>
            MZ.
          </span>

          <span className={css({ fontSize: 'sm', color: '#77776f' })}>
            Software Engineer · London
          </span>
        </header>

        <section>
          <p
            className={css({
              color: '#77776f',
              fontSize: 'sm',
              mb: '5',
            })}
          >
            HELLO, I'M MICKAEL
          </p>

          <h1
            className={css({
              fontSize: "6xl",
              fontWeight: 'medium',
              letterSpacing: '-0.045em',
              lineHeight: '1.1',
              maxWidth: '750px',
              mb: '8',
            })}
          >
            Building things for the web, with care and curiosity.
          </h1>

          <p
            className={css({
              color: '#77776f',
              fontSize: 'lg',
              lineHeight: '1.8',
              maxWidth: '550px',
              mb: '10',
            })}
          >
            Senior software engineer based in London.
            Interested in thoughtful interfaces, technology,
            photography and the details of everyday life.
          </p>

          <div className={css({ display: 'flex', gap: '4', flexWrap: 'wrap' })}>
            <a
              href="mailto:hello@example.com"
              className={css({
                bg: '#242420',
                color: 'white',
                px: '6',
                py: '3',
                borderRadius: 'md',
                fontSize: 'sm',
                _hover: { bg: '#44443e' },
              })}
            >
              Get in touch ↗
            </a>

            <a
              href="https://github.com"
              className={css({
                border: '1px solid #d8d6cf',
                px: '6',
                py: '3',
                borderRadius: 'md',
                fontSize: 'sm',
                _hover: { bg: '#eeede8' },
              })}
            >
              GitHub ↗
            </a>
          </div>
        </section>

        <footer
          className={css({
            mt: '32',
            pt: '6',
            borderTop: '1px solid #deddd6',
            color: '#99978e',
            fontSize: 'xs',
          })}
        >
          © 2026 Mickael Zhang
        </footer>
      </div>
    </main>
  )
}

export default App
