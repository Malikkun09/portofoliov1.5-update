import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import Link from 'next/link';
import MenuButton from '@src/components/dom/navbar/components/MenuButton';
import MenuLinks from '@src/components/dom/navbar/components/MenuLinks';
import clsx from 'clsx';
import profile from '@src/constants/profile';
import styles from '@src/components/dom/navbar/styles/index.module.scss';
import { useCallback } from 'react';
import useIsMobile from '@src/hooks/useIsMobile';
import { useRouter } from 'next/router';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function Navbar() {
  const isMobile = useIsMobile();
  const router = useRouter();
  const [lenis] = useStore(useShallow((state) => [state.lenis]));

  const scrollToPosition = useCallback(
    (position, duration = 1.5) => {
      if (lenis) {
        lenis.scrollTo(position, {
          duration,
          force: true,
          easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
          onComplete: () => {
            lenis.start();
          },
        });
      }
    },
    [lenis],
  );

  const goToTop = useCallback(() => {
    if (router.pathname === '/') {
      scrollToPosition(0);
    }
  }, [router.pathname, scrollToPosition]);

  const goToContact = useCallback(() => {
    const contactEl = document?.getElementById('contact');
    const mainElement = document?.querySelector('main');
    if (contactEl && lenis && mainElement) {
      scrollToPosition(mainElement.scrollHeight);
      return;
    }
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    window.open(profile.whatsappHref, '_blank', 'noopener,noreferrer');
  }, [lenis, scrollToPosition]);

  const isChatbot = router.pathname === '/projects/chatbot' || router.pathname === '/projects/chat';

  return (
    <>
      <MenuLinks />

      <header className={styles.root} role="banner">
        <div className={styles.innerHeader}>
          <Link onClick={goToTop} aria-label="Go to homepage" scroll={false} href="/" className={styles.brandLink}>
            <span className={clsx('bold', 'h4')}>{profile.brand}</span>
          </Link>

          <nav className={styles.pageNav} aria-label="Primary navigation">
            <Link scroll={false} href="/" className={router.pathname === '/' ? styles.active : undefined}>
              Home
            </Link>
            <Link scroll={false} href="/about" className={router.pathname === '/about' ? styles.active : undefined}>
              About
            </Link>
            <Link scroll={false} href="/projects" className={router.pathname.startsWith('/projects') ? styles.active : undefined}>
              Projects
            </Link>
            {!isChatbot ? (
              <button type="button" onClick={goToContact} className={styles.navButton}>
                Contact
              </button>
            ) : (
              <a href={profile.whatsappHref} target="_blank" rel="noopener noreferrer">
                Contact
              </a>
            )}
          </nav>

          <div className={styles.rightContainer}>
            {!isMobile && <ButtonLink href={profile.whatsappHref} label="WHATSAPP" target />}
            <MenuButton />
          </div>
        </div>
      </header>
    </>
  );
}

export default Navbar;
