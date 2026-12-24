import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import FloatingMeshes from '@src/pages/components/home/components/floatingMeshes/Index';
import clsx from 'clsx';
import profile from '@src/constants/profile';
import styles from '@src/pages/components/home/styles/home.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useRef } from 'react';

function Home() {
  const isMobile = useIsMobile();
  const rootRef = useRef();

  const heroIntro = 'I build business profile websites, simple stock & CRUD systems, and interactive interfaces that turn ideas into dependable everyday tools.';

  const renderHeroActions = () => (
    <div className={styles.heroActions}>
      <ButtonLink compact variant="dark" href="/projects" label="VIEW PROJECTS" />
      <ButtonLink compact href={profile.whatsappHref} label="WHATSAPP" target />
      <a className={clsx('p-x', styles.emailQuickLink)} href={profile.emailHref}>
        {profile.email}
      </a>
    </div>
  );

  return (
    <section ref={rootRef} className={clsx(styles.root)}>
      <div className={clsx(styles.topContainer, 'layout-grid-inner')}>
        <div className={styles.leftContainer}>
          <h1 className={clsx('h2', styles.heroHeadline)}>
            <span>Remarkable</span>
            <span className="bold">Digital Experiences</span>
          </h1>
        </div>
        {!isMobile && (
          <div className={styles.rightContainer}>
            <p className={clsx('h6', styles.heroSubcopy)}>{heroIntro}</p>
            {renderHeroActions()}
          </div>
        )}
      </div>

      <div className={styles.bottomContainer}>
        <FloatingMeshes />
      </div>
      {isMobile && (
        <div className={styles.rightContainerMobile}>
          <p className={clsx('h6', styles.heroSubcopy)}>{heroIntro}</p>
          {renderHeroActions()}
        </div>
      )}

      <div className={styles.scrollHint} aria-hidden="true">
        <span>Scroll down</span>
      </div>
    </section>
  );
}

export default Home;
