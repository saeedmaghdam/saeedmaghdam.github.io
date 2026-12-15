# aghdam.nl

## Build the site

The bundled Windows executable is Hugo `0.170.1`. Initialize the pinned Anatole theme before your first build:

```powershell
git submodule update --init
.\hugo.exe --noBuildLock
```

GitHub Pages publishes `docs/` from `main`. The custom domain comes from `static/CNAME`, which Hugo copies into `docs/`.

## Create and deploy a new post

```powershell
.\hugo.exe new content post/my-post.md
```

Edit the new post, build the site, and commit the source and generated `docs/` changes together. Push that commit to `main` to deploy.
