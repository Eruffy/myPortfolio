import { defineConfig } from 'astro/config';

const repository = process.env.GITHUB_REPOSITORY?.split('/') ?? [];
const [owner, name] = repository;
const isUserSite = name?.toLowerCase() === `${owner?.toLowerCase()}.github.io`;

export default defineConfig({
  site: owner ? `https://${owner}.github.io` : undefined,
  base: owner && !isUserSite ? `/${name}` : '/',
  trailingSlash: 'always',
});

