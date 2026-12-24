import SplitType from 'split-type';
import clsx from 'clsx';
import gsap from 'gsap';
import profile from '@src/constants/profile';
import styles from '@src/components/dom/styles/loader.module.scss';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useRef } from 'react';
import { useRouter } from 'next/router';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function Loader() {
  const [lenis, introOut, setIntroOut, setIsLoading, setIsAbout] = useStore(useShallow((state) => [state.lenis, state.introOut, state.setIntroOut, state.setIsLoading, state.setIsAbout]));

  const progressRef = useRef(null);
  const fullNameRef = useRef(null);
  const shortNameRef = useRef(null);
  const root = useRef(null);
  const router = useRouter();

  useIsomorphicLayoutEffect(() => {
    let ctx;
    if (!introOut) {
      setIsAbout(router.asPath === '/about');

      const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        gsap.set(root.current, { x: '-100%' });
        gsap.set('main', { x: '0px', scale: 1, opacity: 1, height: 'auto', border: 'none', borderRadius: 0, pointerEvents: 'auto' });
        gsap.set(document?.getElementById('layout'), { height: '100%' });
        gsap.set('header', { autoAlpha: 1 });
        setIntroOut(true);
        setIsLoading(false);
        lenis?.start();
        return undefined;
      }

      ctx = gsap.context(() => {
        gsap.to(progressRef.current, {
          duration: 1.15,
          ease: 'power2.inOut',
          innerText: `${100}%`,
          roundProps: 'innerText',
          snap: {
            innerText: 1,
          },
          onComplete: () => {
            gsap.set('header', {
              autoAlpha: 0,
              ease: 'power2.inOut',
            });

            const splitted = new SplitType(fullNameRef.current, {
              types: 'lines',
              tagName: 'span',
            });
            splitted.lines?.forEach((line) => {
              gsap.to(line, {
                ease: 'power4.inOut',
                top: '-12vw',
                duration: 0.55,
              });
            });
            gsap.to(shortNameRef.current, {
              opacity: 1,
              duration: 0.25,
            });
            const splittedShort = new SplitType(shortNameRef.current, {
              types: 'lines',
              tagName: 'span',
            });
            splittedShort.lines?.forEach((line) => {
              gsap.to(line, {
                ease: 'power4.inOut',
                top: '0px',
                duration: 0.55,
              });
            });

            const splittedProgress = new SplitType(progressRef.current, {
              types: 'lines',
              tagName: 'span',
            });
            splittedProgress.lines?.forEach((line) => {
              gsap.to(line, {
                ease: 'power4.inOut',
                top: '-12vw',
                duration: 0.55,
              });
            });
            lenis?.scrollTo(0, { force: true });
            gsap.set(document?.getElementById('layout'), {
              height: '90%',
            });

            gsap.set('main', {
              x: '100%',
              scale: 0.9,
              opacity: 1,
              border: '2px solid #f0f4f1',
              borderRadius: '1.3888888889vw',
            });

            gsap.to(root.current, {
              scale: 0.9,
              ease: 'power2.inOut',
              delay: 0.35,
              duration: 0.35,
              borderRadius: '1.3888888889vw',
            });
            gsap.to(root.current, {
              ease: 'power2.inOut',
              delay: 0.7,
              duration: 0.4,
              x: '-100%',
            });

            gsap.to('main', {
              ease: 'power2.inOut',
              delay: 0.7,
              duration: 0.4,
              x: '0px',
            });
            gsap.to('main', {
              ease: 'power2.inOut',
              delay: 1.05,
              duration: 0.35,
              scale: 1,
              borderRadius: 0,
            });
            gsap.to(document?.getElementById('layout'), {
              ease: 'power2.inOut',
              delay: 1.05,
              duration: 0.35,
              height: '100%',
            });
            gsap.to('header', {
              delay: 1.1,
              duration: 0.35,
              ease: 'power2.inOut',
              autoAlpha: 1,
            });
            gsap.to('main', {
              ease: 'power2.inOut',
              delay: 1.35,
              height: 'auto',
              border: 'none',
              pointerEvents: 'auto',
              onComplete: () => {
                setIntroOut(true);
                setIsLoading(false);
                lenis?.start();
              },
            });
          },
        });
      });
    } else if (ctx) {
      ctx.kill();
    }

    return () => {
      if (ctx) {
        ctx.kill();
      }
    };
  }, [lenis, introOut]);

  return (
    <div id="loader" ref={root} className={clsx(styles.root, 'layout-block-inner')} aria-hidden={introOut}>
      <div className={styles.innerContainer}>
        <div className={styles.fullNameContainer}>
          <div ref={fullNameRef} className={clsx(styles.fullName, 'h2')}>
            {introOut ? 'Loading' : profile.shortFullName}
          </div>
        </div>

        {!introOut && (
          <div className={styles.shortNameContainer}>
            <div ref={shortNameRef} className={clsx(styles.shortName, 'h2')}>
              {profile.shortName}
            </div>
          </div>
        )}

        {!introOut && (
          <div className={styles.progressContainer}>
            <div ref={progressRef} className={clsx(styles.progress, 'h1')}>
              0%
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Loader;
