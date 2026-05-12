# Deploying to Vercel

1. Push this project to GitHub, GitLab, or Bitbucket.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Keep the project root as this folder.
4. Use the default install command detected by Vercel.
5. Set the build command to:

```sh
bun run build
```

If Vercel does not detect Bun, use:

```sh
npm install
npm run build
```

The app uses TanStack Start with Nitro, which generates the Vercel-compatible server output during `vite build`.
