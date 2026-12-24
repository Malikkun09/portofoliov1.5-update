import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import clsx from 'clsx';
import styles from '@src/pages/about/components/overview/styles/overview.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';

function Overview() {
  const isMobile = useIsMobile();

  return (
    <section className={clsx(styles.root, 'layout-grid-inner')}>
      <div className={styles.title}>
        {isMobile ? (
          <AppearTitle key="mobile-quote">
            <h2 className="h3">The front-end developer&apos;s role </h2>
            <div className="h3">
              is like a kind host, <span className="medium">ensuring</span>
            </div>
            <div className="h3">
              visitors have a <span className="medium">smooth</span> and
            </div>
            <div className="h3">
              <span className="medium">enjoyable</span> experience.
            </div>
          </AppearTitle>
        ) : (
          <AppearTitle key="desktop-quote">
            <h2 className="h3">The front-end developer&apos;s role is like a</h2>
            <div className="h3">
              kind host, <span className="medium">ensuring</span> visitors have
            </div>
            <div className="h3">
              a <span className="medium">smooth</span> and <span className="medium">enjoyable</span> experience.
            </div>
          </AppearTitle>
        )}
      </div>
      <div className={clsx(styles.text, 'p-l', styles.myStory)}>
        <AppearTitle>
          <span>Some words</span>
        </AppearTitle>
      </div>
      <div className={styles.desc}>
        {!isMobile ? (
          <AppearTitle key="desktop-overview">
            <div className="h6">Hey there! I&apos;m Malik, a PPLG student at SMK Informatika Fithrah </div>
            <div className="h6">Insani in Cimahi. I learn by building: websites, interfaces, systems,</div>
            <div className="h6">and visual experiments. Software, UI/UX, AI, and security are the</div>
            <div className="h6">lanes I keep walking — still a student, already shipping work.</div>
            <div className={clsx(styles.paddingTop, 'h6')}>When I&apos;m not in class or on PKL, I&apos;m usually in a terminal, a Figma</div>
            <div className="h6">file, or an animation timeline. I like interfaces that feel designed,</div>
            <div className="h6">not default — type, contrast, and motion doing real work.</div>
            <div className={clsx(styles.paddingTop, 'h6')}>This site is my digital house: projects, experiments, and process.</div>
            <div className="h6">Not a claim of seniority. Just the work that already exists, arranged</div>
            <div className="h6">so you can walk through it.</div>

            <div className={clsx(styles.paddingTop, 'h6')}>If you want to build something, I&apos;m listening.</div>
            <div className={clsx(styles.paddingTop, 'h6')}>Muhammad Malik Fajar El Syarif.</div>
          </AppearTitle>
        ) : (
          <AppearTitle key="mobile-overview">
            <div className="h6">Hey there! I&apos;m Malik, a PPLG student at SMK Informatika </div>
            <div className="h6">Fithrah Insani in Cimahi. I learn by building: websites,</div>
            <div className="h6">interfaces, systems, and visual experiments. Software,</div>
            <div className="h6">UI/UX, AI, and security are the lanes I keep walking.</div>
            <div className={clsx(styles.paddingTop, 'h6')}>When I&apos;m not in class or on PKL, I&apos;m usually in a terminal, </div>
            <div className="h6">a Figma file, or an animation timeline. I like interfaces that</div>
            <div className="h6">feel designed, not default — type, contrast, and motion</div>
            <div className="h6">doing real work.</div>
            <div className={clsx(styles.paddingTop, 'h6')}>This site is my digital house: projects, experiments, and</div>
            <div className="h6">process. Not a claim of seniority. Just the work that</div>
            <div className="h6">already exists, arranged so you can walk through it.</div>
            <div className={clsx(styles.paddingTop, 'h6')}>If you want to build something, I&apos;m listening.</div>
            <div className={clsx(styles.paddingTop, 'h6')}>Muhammad Malik Fajar El Syarif.</div>
          </AppearTitle>
        )}
      </div>
    </section>
  );
}
export default Overview;
