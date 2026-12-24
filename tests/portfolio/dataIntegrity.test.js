import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

import { certificates, groupCertificates } from '@src/constants/certificates';
import footerLinks from '@src/components/dom/navbar/constants/footerLinks';
import profile from '@src/constants/profile';
import projects, { featuredProjects } from '@src/constants/projects';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const publicDir = path.join(rootDir, 'public');

describe('portfolio contact profile', () => {
  it('stores verified official contact details', () => {
    expect(profile.email).toBe('malikacconlyone@gmail.com');
    expect(profile.emailHref).toBe('mailto:malikacconlyone@gmail.com');
    expect(profile.whatsappNumber).toBe('08891983723');
    expect(profile.whatsappHref).toBe('https://wa.me/628891983723');
    expect(profile.linkedinHref).toBe('https://www.linkedin.com/in/muhammad-malik-fajar-el-syarif-05773a392/');
    expect(profile.githubHref).toBe('https://github.com/Malikkun09');
  });

  it('includes GitHub and LinkedIn in footer social links', () => {
    const hrefs = footerLinks.map((link) => link.href);
    expect(hrefs).toContain('https://github.com/Malikkun09');
    expect(hrefs).toContain('https://www.linkedin.com/in/muhammad-malik-fajar-el-syarif-05773a392/');
  });
});

describe('projects metadata and hierarchy', () => {
  it('keeps all 8 existing projects and features Sistem Inventaris PKL and Courtline at the top', () => {
    expect(projects).toHaveLength(8);
    expect(projects[0].id).toBe('project3');
    expect(projects[0].title).toBe('Sistem Inventaris PKL');
    expect(projects[0].featured).toBe(true);
    expect(projects[1].id).toBe('project5');
    expect(projects[1].title).toBe('Courtline');
    expect(projects[1].featured).toBe(true);
    expect(featuredProjects.map((project) => project.id)).toEqual(['project3', 'project5']);
  });

  it('provides uniform metadata, honest demo/repo status, and existing local media for every project', () => {
    projects.forEach((project) => {
      expect(project.id).toBeTruthy();
      expect(project.title).toBeTruthy();
      expect(project.summary).toBeTruthy();
      expect(project.role).toBeTruthy();
      expect(project.date).toBeTruthy();
      expect(project.status).toBeTruthy();
      expect(Array.isArray(project.stack)).toBe(true);
      expect(project.stack.length).toBeGreaterThan(0);

      // Every project either has a public demo URL or an explicit non-empty demoStatus label.
      expect(Boolean(project.demoUrl || project.demoStatus)).toBe(true);

      // Cover image and every gallery asset exist on disk under public/.
      const coverPath = path.join(publicDir, project.img.replace(/^\//, ''));
      expect(fs.existsSync(coverPath)).toBe(true);

      expect(project.images.length).toBeGreaterThan(0);
      project.images.forEach((media) => {
        expect(media.alt).toBeTruthy();
        const mediaPath = path.join(publicDir, media.src.replace(/^\//, ''));
        expect(fs.existsSync(mediaPath)).toBe(true);
      });
    });
  });
});

describe('impact-grouped certificates helper', () => {
  it('stays empty until real certificates are added to src/constants/certificates.js', () => {
    expect(certificates).toEqual([]);
    expect(groupCertificates()).toEqual([]);
  });

  it('groups certificates into impact tiers ordered core -> specialized -> supporting and newest first', () => {
    const sample = [
      { id: 'c1', group: 'supporting', title: 'Hackathon Participation', issuer: 'BPJS', year: '2025', credentialUrl: null },
      { id: 'c2', group: 'core', title: 'Full-Stack Web Track', issuer: 'DBS Foundation', year: '2026', credentialUrl: 'https://example.com/cred' },
      { id: 'c3', group: 'specialized', title: 'Web Security Fundamentals', issuer: 'Dicoding', year: '2025', credentialUrl: null },
      { id: 'c4', group: 'specialized', title: 'Laravel Backend', issuer: 'Dicoding', year: '2026', credentialUrl: 'https://example.com/laravel' },
    ];

    const grouped = groupCertificates(sample);
    expect(grouped.map((g) => g.id)).toEqual(['core', 'specialized', 'supporting']);
    expect(grouped[1].items.map((item) => item.id)).toEqual(['c4', 'c3']);
  });
});
