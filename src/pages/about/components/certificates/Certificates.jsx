import clsx from 'clsx';
import { certificates as defaultCertificates, groupCertificates } from '@src/constants/certificates';
import styles from '@src/pages/about/components/certificates/styles/certificates.module.scss';

function Certificates({ items = defaultCertificates }) {
  const grouped = groupCertificates(items);

  if (grouped.length === 0) {
    return null;
  }

  return (
    <section id="certificates" className={clsx(styles.root, 'layout-block-inner')} aria-labelledby="certificates-heading">
      <div className={styles.header}>
        <h2 id="certificates-heading" className={clsx(styles.title, 'h1')}>
          Certifications
        </h2>
        <p className={clsx(styles.lead, 'p-l')}>Grouped by impact and relevance — core competencies first, followed by specialized web/security training and supporting credentials.</p>
      </div>

      <div className={styles.groups}>
        {grouped.map((group, groupIndex) => (
          <div key={group.id} className={styles.groupBlock}>
            <div className={styles.groupInfo}>
              <span className={clsx('p-xs', styles.groupIndex)}>{String(groupIndex + 1).padStart(2, '0')}</span>
              <h3 className={clsx('h4', styles.groupTitle)}>{group.title}</h3>
              <p className={clsx('p', styles.groupDesc)}>{group.description}</p>
            </div>

            <ul className={styles.itemList}>
              {group.items.map((cert) => (
                <li key={cert.id || `${cert.title}-${cert.year}`} className={styles.itemCard}>
                  <div className={styles.itemMain}>
                    <h4 className={clsx('h6', styles.itemTitle)}>{cert.title}</h4>
                    <p className={clsx('p', styles.itemIssuer)}>{cert.issuer}</p>
                  </div>
                  <div className={styles.itemMeta}>
                    {cert.year ? <span className={clsx('p-x', styles.itemYear)}>{cert.year}</span> : null}
                    {cert.credentialUrl ? (
                      <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className={clsx('p-xs', styles.credentialLink)}>
                        Verify Credential ↗
                      </a>
                    ) : (
                      <span className={clsx('p-xs', styles.credentialMuted)}>Credential on file</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;
