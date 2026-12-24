import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import FruitNinja from '@src/components/dom/prefooter/Index';
import clsx from 'clsx';
import profile from '@src/constants/profile';
import styles from '@src/components/dom/styles/preFooter.module.scss';

function PreFooter() {
  return (
    <section className={clsx(styles.root, 'layout-block-inner')}>
      <div className={styles.textsContainer}>
        <h2 className={clsx('h1', styles.headline)}>
          <span>Let&apos;s slice through</span>
          <span>your next challenge</span>
          <span>together!</span>
        </h2>
        <div className={styles.ctaContent}>
          <p className={clsx('h6', styles.subtitle)}>{profile.consultationCta}</p>
          <div className={styles.ctaActions}>
            <ButtonLink variant="dark" href={profile.whatsappHref} label={`WHATSAPP · ${profile.whatsappNumber}`} target />
            <ButtonLink href={profile.emailHref} label="EMAIL ME" />
          </div>
        </div>
      </div>

      <div className={styles.canvas}>
        <FruitNinja />
      </div>
    </section>
  );
}

export default PreFooter;
