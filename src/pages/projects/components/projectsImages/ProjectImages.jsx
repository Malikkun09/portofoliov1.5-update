/* eslint-disable no-nested-ternary */
/* eslint-disable react/no-array-index-key */
import { Fragment, useCallback } from 'react';

import Image from 'next/image';
import ProjectVideo from '@src/components/dom/projectVideo/Index';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import styles from '@src/pages/projects/components/projectsImages/styles/projectImages.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';

function ProjectImages({ project }) {
  const isMobile = useIsMobile();

  const renderMediaContainer = useCallback(
    ({ tag, src, isRight, index, title, alt }) => {
      const imageAlt = alt || `${title} interface preview ${index + 1}`;
      const isFirst = index === 0;

      if (tag === 'video') {
        return (
          <div className={styles.videoContainer}>
            <ProjectVideo src={src} title={title} />
          </div>
        );
      }
      if (tag === 'small') {
        return (
          <div style={{ gridColumn: !isMobile ? (!isRight ? '1 / 9' : ' 9 / 17') : !isRight ? '1 / 4' : ' 4 / 7' }} className={styles.imageContainer}>
            <Image priority={isFirst} sizes="(max-width: 812px) 46vw, 30vw" src={src} fill alt={imageAlt} style={{ objectFit: 'cover' }} />
          </div>
        );
      }
      if (tag === 'big') {
        return (
          <div className={styles.bigContainer}>
            <Image priority={isFirst} sizes="(max-width: 812px) 92vw, 60vw" src={src} fill alt={imageAlt} style={{ objectFit: 'cover' }} />
          </div>
        );
      }
      if (tag === 'medium') {
        return (
          <div className={styles.mediumContainer}>
            <Image priority={isFirst} sizes="(max-width: 812px) 92vw, 60vw" src={src} fill alt={imageAlt} style={{ objectFit: 'cover' }} />
          </div>
        );
      }
      return null;
    },
    [isMobile],
  );

  return (
    <section className={clsx(styles.root, 'layout-grid-inner')} aria-label={`${project.title} gallery`}>
      {project.images.map((image, index) => (
        <Fragment key={`${project.id || project.title}-image-${index}`}>{renderMediaContainer({ ...image, index, title: project.title })}</Fragment>
      ))}
    </section>
  );
}

ProjectImages.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string.isRequired,
    images: PropTypes.arrayOf(
      PropTypes.shape({
        tag: PropTypes.string.isRequired,
        src: PropTypes.string.isRequired,
        isRight: PropTypes.bool,
        alt: PropTypes.string,
      }),
    ).isRequired,
  }).isRequired,
};

export default ProjectImages;
