/* eslint-disable react/no-array-index-key */
import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import ProjectNewBadge from '@src/components/dom/ProjectNewBadge';
import clsx from 'clsx';
import profile from '@src/constants/profile';
import styles from '@src/pages/projects/components/projectDetails/styles/projectDetails.module.scss';

function ProjectDetails({ project }) {
  return (
    <div className={styles.root}>
      <div className={styles.badges}>
        {project.featured ? <span className={styles.featuredBadge}>{project.featuredTag || 'FEATURED'}</span> : null}
        {project.isNew ? <ProjectNewBadge /> : null}
        <span className={clsx('p-xs', styles.statusBadge)}>{project.status}</span>
      </div>

      <h1 className={clsx(styles.title, 'h3')}>{project.title}</h1>

      <dl className={styles.metaGrid}>
        <div className={styles.metaItem}>
          <dt className={clsx('p-xs', styles.metaLabel)}>Role &amp; Context</dt>
          <dd className={clsx('p', styles.metaValue)}>{project.role}</dd>
        </div>
        <div className={styles.metaItem}>
          <dt className={clsx('p-xs', styles.metaLabel)}>Year</dt>
          <dd className={clsx('p', styles.metaValue)}>{project.date}</dd>
        </div>
      </dl>

      <div className={styles.others}>
        <div className={styles.desc}>
          {project.desc.map((des, index) => (
            <p className={clsx('p-l', styles.paragraph)} key={`${project.id}-desc-${index}`}>
              {des}
            </p>
          ))}
        </div>

        {project.stack && project.stack.length > 0 ? (
          <div className={styles.stackBlock}>
            <span className={clsx('p-xs', styles.metaLabel)}>Tech Stack</span>
            <div className={styles.stackList}>
              {project.stack.map((tech) => (
                <span key={`${project.id}-tech-${tech}`} className={clsx('p-xs', styles.stackChip)}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        <div className={styles.actionsRow}>
          {project.demoUrl ? <ButtonLink compact variant="dark" target={!project.isInternalDemo} href={project.demoUrl} label={project.demoLabel || 'LIVE DEMO'} /> : null}
          {project.repoUrl ? <ButtonLink compact target href={project.repoUrl} label={project.repoLabel || 'SOURCE CODE'} /> : null}
          {!project.demoUrl && project.demoStatus ? <span className={clsx('p-xs', styles.availabilityNote)}>{project.demoStatus}</span> : null}
          {!project.repoUrl && project.repoStatus ? <span className={clsx('p-xs', styles.availabilityNote)}>{project.repoStatus}</span> : null}
        </div>

        <p className={clsx('p-x', styles.inquiryNote)}>
          Want something similar for your business or team?{' '}
          <a href={profile.whatsappHref} target="_blank" rel="noopener noreferrer">
            WhatsApp ({profile.whatsappNumber})
          </a>{' '}
          or <a href={profile.emailHref}>Email</a>.
        </p>
      </div>
    </div>
  );
}

export default ProjectDetails;
