import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import Image from 'next/image';
import Link from 'next/link';
import ProjectNewBadge from '@src/components/dom/ProjectNewBadge';
import clsx from 'clsx';
import styles from '@src/pages/projects/components/nextProject/styles/nextProject.module.scss';

function NextProject({ nextProject }) {
  return (
    <>
      <section className={clsx(styles.titleContainer, 'layout-block-inner')}>
        <h2 className={clsx(styles.title, 'h1')}>
          <AppearByWords>Next Project</AppearByWords>
        </h2>
      </section>
      <section className={clsx(styles.nextRoot, 'layout-block-inner')}>
        <div className={styles.innerContainer}>
          <article id={nextProject.id} className={clsx(styles.card)}>
            <div className={styles.projectsWrap}>
              <div className={clsx(styles.container, 'layout-grid-inner')}>
                <div className={styles.projectsDetails}>
                  <div className={styles.metaRow}>
                    {nextProject.featured ? <span className={styles.featuredBadge}>{nextProject.featuredTag || 'FEATURED'}</span> : null}
                    <span className={clsx('p-x', styles.metaText)}>
                      {nextProject.role} · {nextProject.date}
                    </span>
                  </div>
                  <h3 className={clsx(styles.cardTitle, 'h3')}>
                    <span>{nextProject.title}</span>
                    {nextProject.isNew ? <ProjectNewBadge /> : null}
                  </h3>
                  <p className={clsx('p-l', styles.cardSummary)}>{nextProject.summary}</p>
                  <div className={styles.projectActions}>
                    <ButtonLink compact href={nextProject.link} label="VIEW PROJECT" />
                    {nextProject.demoUrl && nextProject.demoUrl !== nextProject.link ? (
                      <ButtonLink compact target={!nextProject.isInternalDemo} href={nextProject.demoUrl} label={nextProject.demoLabel || 'LIVE DEMO'} />
                    ) : null}
                    {nextProject.repoUrl ? <ButtonLink compact target href={nextProject.repoUrl} label={nextProject.repoLabel || 'SOURCE CODE'} /> : null}
                    {!nextProject.demoUrl && nextProject.demoStatus ? <span className={clsx('p-xs', styles.statusPill)}>{nextProject.demoStatus}</span> : null}
                  </div>
                </div>
                <Link aria-label={`View ${nextProject.title} case study`} scroll={false} href={nextProject.link} className={styles.imageContainer}>
                  <Image sizes="(max-width: 812px) 92vw, 48vw" src={nextProject.img} fill alt={`${nextProject.title} interface preview`} style={{ objectFit: 'cover' }} />
                </Link>
              </div>
            </div>

            <div className={styles.canvas} aria-hidden="true">
              <Image sizes="100vw" src={nextProject.img} fill alt="" style={{ objectFit: 'cover' }} />
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

export default NextProject;
