import { useMemo, useRef } from 'react';

import Image from 'next/image';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/about/components/hero/styles/hero.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useWindowSize } from '@darkroom.engineering/hamo';

function Hero() {
  const rootRef = useRef();
  const windowSize = useWindowSize();
  const isMobile = useIsMobile();
  const heroImageRef = useRef();

  const mainScroller = useMemo(() => {
    if (typeof window !== 'undefined') {
      return document.querySelector('main');
    }
    return null;
  }, []);

  const setupHeroAnimation = () => {
    const ctx = gsap.context(() => {
      gsap.set(heroImageRef.current, { yPercent: !isMobile ? -10 : 0 });
      gsap.to(heroImageRef.current, {
        yPercent: 20,
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: `bottom+=${windowSize.height * 0.35}`,
          scrub: true,
          scroller: mainScroller,
          invalidateOnRefresh: true,
        },
      });
    });

    return ctx;
  };

  useIsomorphicLayoutEffect(() => {
    const ctx = setupHeroAnimation();
    return () => ctx.kill();
  }, [windowSize.height, isMobile]);

  return (
    <section ref={rootRef} className={clsx(styles.root, 'layout-block-inner')}>
      <div className={styles.titleContainer}>
        <h1 className={clsx(styles.title, 'h2')}>Creating pixel-perfect interfaces from idea to deployment.</h1>
      </div>
      <div className={styles.wrapper}>
        <div ref={heroImageRef} className={styles.imageContainer}>
          <Image priority quality={90} src="/giats/back.webp" sizes="100vw" fill alt="Portrait background of Muhammad Malik Fajar" style={{ objectFit: 'cover' }} />
        </div>
      </div>
    </section>
  );
}

export default Hero;
