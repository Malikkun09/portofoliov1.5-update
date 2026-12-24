/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable no-nested-ternary */

import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import CustomHead from '@src/components/dom/CustomHead';
import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import ProjectNewBadge from '@src/components/dom/ProjectNewBadge';
import projects, { featuredProjects } from '@src/constants/projects';
import styles from '@src/pages/projects/projects.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import useProjectStackAnimation from '@src/hooks/useProjectStackAnimation';
import { useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

const seo = {
  title: 'Malik Fajar — Projects',
  description:
    'Selected web apps and websites by Muhammad Malik Fajar: Sistem Inventaris PKL (Laravel stock management), Courtline (venue profile website), Multimodal Chatbot, SkillMatch, JKN BPJS Navigator, EduVerse, YOLO-World, and OLED Portfolio.',
  keywords: [
    'Malik Fajar Projects',
    'Portfolio',
    'Sistem Inventaris PKL',
    'Laravel Inventory',
    'Courtline',
    'Multimodal Chatbot',
    'SkillMatch',
    'JKN BPJS Navigator',
    'EduVerse',
    'YOLO-World',
    'OLED Portfolio',
    'Web Development',
  ],
};

function Page() {
  const isMobile = useIsMobile();
  const projectRefs = useRef([]);
  const detailRefs = useRef([]);
  const [isLoading] = useStore(useShallow((state) => [state.isLoading]));

  useProjectStackAnimation({ isLoading, canvasRefs: projectRefs, detailRefs });

  return (
    <>
      <CustomHead {...seo} />
      <section className={clsx(styles.titleContainer, 'layout-block-inner')}>
        <h1 className={clsx(styles.title, 'h1')}>All Projects</h1>
        <p className={clsx(styles.pageLead, 'h6')}>
          Business websites, inventory systems, and interactive experiments — built with clean structure, honest status labels, and measurable day-to-day usefulness.
        </p>
      </section>

      <section className={clsx(styles.featuredSection, 'layout-block-inner')} aria-labelledby="featured-projects-heading">
        <div className={styles.sectionHeader}>
          <h2 id="featured-projects-heading" className={clsx(styles.sectionTitle, 'h4')}>
            Featured Projects
          </h2>
          <p className={clsx(styles.sectionNote, 'p-l')}>Two flagship examples suited for small businesses, local venues, and operational teams.</p>
        </div>

        <div className={styles.featuredGrid}>
          {featuredProjects.map((project, idx) => (
            <article key={`featured-${project.id}`} className={styles.featuredCard}>
              <Link href={project.link} scroll={false} className={styles.featuredThumb} aria-label={`Open ${project.title} case study`}>
                <Image priority={idx === 0} src={project.img} fill sizes="(max-width: 812px) 92vw, 45vw" alt={`${project.title} interface preview`} style={{ objectFit: 'cover' }} />
              </Link>
              <div className={styles.featuredBody}>
                <div className={styles.featuredMetaTop}>
                  <span className={styles.featuredPill}>{project.featuredTag || 'FEATURED'}</span>
                  <span className={clsx('p-xs', styles.featuredStatus)}>{project.status}</span>
                </div>
                <h3 className={clsx('h4', styles.featuredTitle)}>{project.title}</h3>
                <p className={clsx('p-x', styles.featuredRole)}>
                  {project.role} · {project.date}
                </p>
                <p className={clsx('p-l', styles.featuredSummary)}>{project.summary}</p>
                <div className={styles.featuredStack} aria-label="Tech stack">
                  {project.stack.map((tech) => (
                    <span key={`feat-${project.id}-${tech}`} className={clsx('p-xs', styles.featuredChip)}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className={styles.featuredActions}>
                  <ButtonLink compact variant="dark" href={project.link} label="VIEW CASE STUDY" />
                  {project.demoUrl ? <ButtonLink compact target={!project.isInternalDemo} href={project.demoUrl} label={project.demoLabel || 'LIVE DEMO'} /> : null}
                  {project.repoUrl ? <ButtonLink compact target href={project.repoUrl} label={project.repoLabel || 'SOURCE CODE'} /> : null}
                  {!project.demoUrl && project.demoStatus ? <span className={clsx('p-xs', styles.featuredDemoStatus)}>{project.demoStatus}</span> : null}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.archiveHeader}>
          <h2 className={clsx(styles.sectionTitle, 'h4')}>Complete Archive ({projects.length} Projects)</h2>
          <p className={clsx(styles.sectionNote, 'p-l')}>Every project in the portfolio with standardized context, tech stack, and demo or repository status.</p>
        </div>
      </section>

      <section className={clsx(styles.root, 'layout-block-inner')}>
        <div className={styles.innerContainer}>
          {projects.map((project, index) => (
            <article id={project.id} key={project.id} className={clsx(styles.card)}>
              <div
                style={
                  !isMobile
                    ? {
                        height: index === projects.length - 1 ? '200svh' : `${200 + 100 * index}svh`,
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
                    <h3 className={clsx(styles.cardTitle, 'h3')}>
                      <span>{project.title}</span>
                      {project.isNew ? <ProjectNewBadge /> : null}
                    </h3>
                    <p className={clsx('p-l', styles.cardSummary)}>{project.summary}</p>
                    <div className={styles.stackList} aria-label="Tech stack">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span key={`archive-${project.id}-${tech}`} className={clsx('p-xs', styles.stackChip)}>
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
                    <Image priority={index === 0} sizes="(max-width: 812px) 92vw, 48vw" src={project.img} fill alt={`${project.title} interface preview`} style={{ objectFit: 'cover' }} />
                  </Link>
                </div>
              </div>
              <div
                ref={(el) => {
                  projectRefs.current[index] = el;
                }}
                className={styles.canvas}
                aria-hidden="true"
              >
                <Image
                  priority={index === 0}
                  sizes="100vw"
                  className={index === 0 ? styles.firstCard : index === projects.length - 1 ? styles.lastCard : undefined}
                  src={project.img}
                  fill
                  alt=""
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default Page;
