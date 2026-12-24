/* eslint-disable react/jsx-props-no-spreading */
import Home from '@src/pages/components/home/Index';
import About from '@src/pages/components/about/Index';
import Quote from '@src/pages/components/quote/Index';
import Projects from '@src/pages/components/projects/Index';
import Clients from '@src/pages/components/clients/Index';
import CustomHead from '@src/components/dom/CustomHead';

const seo = {
  title: 'Malik Fajar — Web Developer & Portfolio',
  description: 'Portfolio of Muhammad Malik Fajar (Cimahi, Indonesia). Building business profile websites, Laravel inventory & CRUD systems, and interactive React/Next.js web interfaces.',
  keywords: [
    'Malik Fajar',
    'Muhammad Malik Fajar',
    'Portfolio',
    'Web Developer Cimahi',
    'Business Website',
    'Laravel Inventory',
    'CRUD Web App',
    'Frontend',
    'React',
    'Next.js',
    'UI/UX',
    'SMK Informatika Fithrah Insani',
    'PPLG',
  ],
};

function Page() {
  return (
    <>
      <CustomHead {...seo} />
      <Home />
      <About />
      <Clients />
      <Quote />
      <Projects />
    </>
  );
}

export default Page;
