import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import Image from 'next/image';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/components/about/styles/about.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useRef } from 'react';

function About() {
  const isMobile = useIsMobile();
  const rootRef = useRef();
  const animatedImageRef = useRef();

  const setupScrollAnimation = () => {
    const ctx = gsap.context(() => {
      gsap.set(animatedImageRef.current, { top: !isMobile ? '-20vw' : '0' });
      if (!isMobile) {
        gsap.to(animatedImageRef.current, {
          top: '20vw',
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            scroller: document?.querySelector('main'),
            invalidateOnRefresh: true,
          },
        });
      }
    });

    return ctx;
  };

  useIsomorphicLayoutEffect(() => {
    const ctx = setupScrollAnimation();
    return () => ctx.kill();
  }, [isMobile]);

  const renderImageContainer = () => (
    <div className={styles.imageContainer}>
      <Image priority src="/giats/front.webp" sizes="(max-width: 812px) 92vw, 48vw" fill alt="Portrait of Muhammad Malik Fajar" style={{ objectFit: 'cover' }} />
    </div>
  );

  return (
    <section ref={rootRef} className={styles.root}>
      <div className={clsx(styles.nameContainer, 'layout-block-inner')}>
        <AppearTitle>
          <h2 className={clsx('h1', 'medium')}>Hey, My name&apos;s</h2>
          <div className={clsx('h1', 'medium')}>Malik Fajar!</div>
        </AppearTitle>
      </div>

      <div className={clsx(styles.container, 'layout-grid-inner')}>
        {isMobile ? renderImageContainer() : null}
        <div className={clsx(styles.descWrapper)} ref={animatedImageRef}>
          <AppearTitle>
            <div className="p-l">“I learn by building — websites, interfaces,</div>
            <div className="p-l">and experiments that teach me how to solve</div>
            <div className="p-l">problems with code, and to finish the work</div>
            <div className="p-l">I start with care and curiosity”</div>
          </AppearTitle>
        </div>
        {!isMobile ? renderImageContainer() : null}
        <div className={clsx(styles.descWrapperBottom)}>
          {!isMobile ? (
            <AppearTitle key="desktop-descWrapperBottom">
              <div className="h6">A PPLG student hailing from Cimahi, Indonesia.</div>
              <div className="h6">With a strong eye for design and a dedication to</div>
              <div className="h6">creating seamless user experiences. I specialize in</div>
              <div className="h6">bringing web applications to life with clean and efficient</div>
              <div className="h6">code.</div>
            </AppearTitle>
          ) : (
            <AppearTitle key="mobile-descWrapperBottom">
              <div className="h6">A PPLG student hailing from Cimahi, Indonesia. With a</div>
              <div className="h6">strong eye for design and a dedication to creating seamless</div>
              <div className="h6">user experiences. I specialize in bringing web applications to life</div>
              <div className="h6">with clean and efficient code.</div>
            </AppearTitle>
          )}
          <div className={clsx(styles.buttonContainer)}>
            <ButtonLink href="/about" label="ABOUT ME" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
