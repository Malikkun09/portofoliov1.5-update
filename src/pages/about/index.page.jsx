/* eslint-disable react/jsx-props-no-spreading */
import Certificates from '@src/pages/about/components/certificates/Certificates';
import Hero from '@src/pages/about/components/hero/Hero';
import Overview from '@src/pages/about/components/overview/Overview';
import Services from '@src/pages/about/components/services/Services';
import Process from '@src/pages/about/components/process/Process';
import CustomHead from '@src/components/dom/CustomHead';

const seo = {
  title: 'About — Malik Fajar',
  description: 'About Muhammad Malik Fajar, PPLG student and web developer in Cimahi, Indonesia — services, workflow, and web development background across Laravel, React, and UI/UX.',
  keywords: ['Malik Fajar', 'About Muhammad Malik Fajar', 'PPLG', 'SMK Informatika Fithrah Insani', 'Cimahi', 'Web Developer', 'Laravel', 'React', 'Next.js'],
};
function Page() {
  return (
    <>
      <CustomHead {...seo} />

      <Hero />
      <Overview />
      <Services />
      <Process />
      <Certificates />
    </>
  );
}

export default Page;
