/* eslint-disable no-return-assign */
/* eslint-disable no-nested-ternary */
import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import ProjectNewBadge from '@src/components/dom/ProjectNewBadge';
import projects from '@src/constants/projects';
import styles from '@src/pages/components/projects/styles/projects.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import useProjectStackAnimation from '@src/hooks/useProjectStackAnimation';
import { useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function Projects() {
  const isMobile = useIsMobile();
  const [isLoading] = useStore(useShallow((state) => [state.isLoading]));

  const projectRefs = useRef([]);
  const detailRefs = useRef([]);

  const selectedProjects = projects.slice(0, 3);

  useProjectStackAnimation({ isLoading, canvasRefs: projectRefs, detailRefs });

  return (
    <>
      <section className={clsx(styles.titleContainer, 'layout-grid-inner')}>
        <h2 className={clsx(styles.title, 'h1')}>
          <AppearByWords>Selected Projects</AppearByWords>
        </h2>
        <p className={clsx(styles.subtitle, 'p-l')}>Highlighting two flagship builds — an operational stock-tracking system and a local venue website — alongside my latest interactive work.</p>
      </section>
      <section className={clsx(styles.root, 'layout-block-inner')}>
        <div className={styles.innerContainer}>
          {selectedProjects.map((project, index) => (
            <article id={project.id} key={project.id} className={clsx(styles.card)}>
              <div
                style={
                  !isMobile
                    ? {
                        height: index === selectedProjects.length - 1 ? '200svh' : `${200 + 100 * index}svh`,
                        top: index === 0 ? '0px' : '-100svh',
                      }
                    : undefined
                }
                className={styles.projectsWrap}
              >
                <div className={clsx(styles.container, 'layout-grid-inner')}>
                  <div
                    ref={(el) => {
                      detailRefs.current[index] = el;
                    }}
                    className={styles.projectsDetails}
                  >
                    <div className={styles.metaRow}>
                      {project.featured ? <span className={styles.featuredBadge}>{project.featuredTag || 'FEATURED'}</span> : null}
                      <span className={clsx('p-x', styles.metaText)}>
                        {project.role} · {project.date}
                      </span>
                    </div>
                    <h3 className={clsx('h3', styles.cardTitle)}>
                      <span>{project.title}</span>
                      {project.isNew ? <ProjectNewBadge /> : null}
                    </h3>
                    <p className={clsx('p-l', styles.cardSummary)}>{project.summary}</p>
                    <div className={styles.stackList} aria-label="Tech stack">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span key={`${project.id}-${tech}`} className={clsx('p-xs', styles.stackChip)}>
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className={styles.projectActions}>
                      <ButtonLink compact href={project.link} label="VIEW PROJECT" />
                      {project.demoUrl && project.demoUrl !== project.link ? (
                        <ButtonLink compact target={!project.isInternalDemo} href={project.demoUrl} label={project.demoLabel || 'LIVE DEMO'} />
                      ) : null}
                      {project.repoUrl ? <ButtonLink compact target href={project.repoUrl} label={project.repoLabel || 'SOURCE CODE'} /> : null}
                      {!project.demoUrl && project.demoStatus ? <span className={clsx('p-xs', styles.statusPill)}>{project.demoStatus}</span> : null}
                    </div>
                  </div>
                  <Link aria-label={`View ${project.title} case study`} scroll={false} href={project.link} className={styles.imageContainer}>
                    <Image priority={index === 0} src={project.img} fill sizes="(max-width: 812px) 92vw, 48vw" alt={`${project.title} interface preview`} style={{ objectFit: 'cover' }} />
                  </Link>
                </div>
              </div>
              <div ref={(el) => (projectRefs.current[index] = el)} className={styles.canvas} aria-hidden="true">
                <Image
                  priority={index === 0}
                  className={index === 0 ? styles.firstCard : index === selectedProjects.length - 1 ? styles.lastCard : undefined}
                  src={project.img}
                  fill
                  sizes="100vw"
                  alt=""
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </article>
          ))}
        </div>
        <div className={styles.buttonContainer}>
          <ButtonLink href="/projects" label={`ALL PROJECTS (${projects.length})`} />
        </div>
      </section>
    </>
  );
}

export default Projects;
