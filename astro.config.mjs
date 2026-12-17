import { defineConfig } from 'astro/config';
import sanity from '@sanity/astro';
import react from '@astrojs/react';
import node from '@astrojs/node';
import netlify from '@astrojs/netlify';
// https://astro.build/config
export default defineConfig({
  // trailingSlash: 'always',
  integrations: [
    sanity({
    projectId:'m6jvncd2',
    dataset: 'production',
    useCdn: false,
    apiVersion: "2026-11-10",
    studioBasePath: '/studio',
    logClientRequests: 'dev',
  }), 
  react(),
],
  adapter: netlify()
});