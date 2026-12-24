import { useEffect, useRef } from 'react';

import Link from 'next/link';
import clsx from 'clsx';
import footerLinks from '@src/components/dom/navbar/constants/footerLinks';
import gsap from 'gsap';
import menuLinks from '@src/components/dom/navbar/constants/menuLinks';
import ProjectNewBadge from '@src/components/dom/ProjectNewBadge';
import projectsLinks from '@src/components/dom/navbar/constants/projectsLinks';
import profile from '@src/constants/profile';
import styles from '@src/components/dom/navbar/styles/menuLinks.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useRouter } from 'next/router';
import { useStore } from '@src/store';

function MenuLinks() {
  const timeline = useRef(gsap.timeline({ paused: true, defaults: { duration: 0.92, ease: 'expo.inOut' } }));
  const isMobile = useIsMobile();
  const [isMenuOpen, setIsMenuOpen, lenis, isLoading] = useStore((state) => [state.isMenuOpen, state.setIsMenuOpen, state.lenis, state.isLoading]);
  const menuRef = useRef();
  const menuLinksItemsRef = useRef([]);
  const router = useRouter();

  const setupMenuAnimation = (gsapTimeline, refs) => {
    const fluidCanvas = document?.getElementById('fluidCanvas');
    const layout = document?.getElementById('layout');
    const scrollbar = document?.getElementById('scrollbar');
    const header = document?.querySelector('header');

    gsap.set(refs.menuRef.current, { pointerEvents: 'none', autoAlpha: 0 });
    gsap.set(refs.menuLinksItemsRef.current, { x: '-100%' });

    gsapTimeline
      .to(refs.menuRef.current, { autoAlpha: 1, stagger: 0.01, pointerEvents: 'auto' }, 0)
      .to(fluidCanvas, { duration: 0, opacity: 0 }, 0)
      .to(refs.menuLinksItemsRef.current, { x: 0, stagger: 0.016, pointerEvents: 'auto' }, 0)
      .to('main', { borderRadius: '1.3888888889vw', border: '2px solid #f0f4f1', scale: 0.9, pointerEvents: 'none', left: '-40vw' }, 0)
      .to(layout, { opacity: isMobile ? 0.05 : 0.3, height: '90svh' }, 0)
      .to(scrollbar, { opacity: 0, right: '46vw', scale: 0.9 }, 0)
      .to(header, { autoAlpha: 0, left: '-40vw', top: isMobile ? '6vw' : '3vw', scale: 0.9, overwrite: true }, 0);
  };

  useEffect(() => {
    const tl = timeline.current;
    const refs = { menuRef, menuLinksItemsRef };
    const ctx = gsap.context(() => {
      setupMenuAnimation(tl, refs, isMobile);
    });

    return () => {
      if (tl) {
        tl.kill();
      }
      ctx.kill();
    };
  }, [isLoading, isMobile]);

  useEffect(() => {
    const tl = timeline.current;
    if (isMenuOpen) {
      tl.play();
    } else {
      tl.reverse();
    }
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setIsMenuOpen(false);
      lenis?.start();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen, lenis, setIsMenuOpen]);

  const goToBottom = () => {
    setIsMenuOpen(false);

    setTimeout(() => {
      const mainElement = document.querySelector('main');
      const contactEl = document.getElementById('contact');
      if (mainElement && lenis) {
        const mainHeight = mainElement.scrollHeight;
        lenis.scrollTo(mainHeight, {
          duration: 1.5,
          force: true,
          easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
          onComplete: () => {
            lenis.start();
          },
        });
      } else if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 850);
  };

  let itemRefIndex = 0;
  const assignItemRef = () => {
    const currentIndex = itemRefIndex;
    itemRefIndex += 1;
    return (el) => {
      menuLinksItemsRef.current[currentIndex] = el;
    };
  };

  const renderMenuLinks = (links, pathname) =>
    links.map((link) => (
      <div ref={assignItemRef()} key={link.title} className={clsx(styles.menuListItem, pathname === link.href && styles.menuListItemActive)}>
        {link.href !== undefined ? (
          <Link aria-label={`Go to ${link.title}`} scroll={false} href={link.href}>
            <span>{link.title}</span>
          </Link>
        ) : (
          <span
            onClick={goToBottom}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                goToBottom();
              }
            }}
          >
            {link.title}
          </span>
        )}
      </div>
    ));

  return (
    <nav id="menu" ref={menuRef} className={styles.menu} aria-label="Site menu">
      <div className={clsx(styles.menuWrapper, 'layout-block-inner')}>
        <div ref={assignItemRef()} className={styles.menuList}>
          {renderMenuLinks(menuLinks, router.pathname)}
        </div>
        <div ref={assignItemRef()} className={styles.menuList}>
          {projectsLinks.map((link) => (
            <div ref={assignItemRef()} key={link.title} className={styles.menuListItem}>
              <Link aria-label={`View ${link.title}`} scroll={false} href={link.href}>
                <span className={styles.menuLinkText}>
                  <span>{link.title}</span>
                  {link.isNew ? <ProjectNewBadge /> : null}
                </span>
              </Link>
            </div>
          ))}
        </div>
        <div ref={assignItemRef()} className={styles.menuList}>
          <div ref={assignItemRef()} className={styles.menuListItem}>
            <a aria-label={`Chat on WhatsApp ${profile.whatsappNumber}`} href={profile.whatsappHref} target="_blank" rel="noopener noreferrer">
              <span>WhatsApp · {profile.whatsappNumber}</span>
            </a>
          </div>
          <div ref={assignItemRef()} className={styles.menuListItem}>
            <a aria-label={`Email ${profile.email}`} href={profile.emailHref}>
              <span>{profile.email}</span>
            </a>
          </div>
        </div>
        <div ref={assignItemRef()} className={styles.menuList}>
          {footerLinks.map((link) => (
            <div ref={assignItemRef()} key={link.title} className={styles.menuListItem}>
              <a aria-label={`Find me on ${link.title}`} target="_blank" rel="noopener noreferrer" href={link.href}>
                <span>{link.title}</span>
              </a>
            </div>
          ))}
        </div>
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => {
            setIsMenuOpen(false);
            lenis?.start();
          }}
          className={styles.menuClose}
        >
          <span aria-hidden="true">&#10005;</span>
        </button>
      </div>
    </nav>
  );
}

export default MenuLinks;
