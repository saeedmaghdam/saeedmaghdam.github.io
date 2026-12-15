# aghdam.nl

## Build the site

Install [Hugo Extended `0.170.1`](https://github.com/gohugoio/hugo/releases/tag/v0.170.1) on your PATH. The site uses local templates in `layouts/` and plain CSS and JavaScript in `static/`. No theme setup is needed.

```sh
hugo --noBuildLock
```

Hugo writes the preview to `public/`. GitHub Actions builds pull requests and publishes `main` to GitHub Pages at `aghdam.nl`. The custom domain is configured in Pages settings and recorded in `static/CNAME`.

## Create and deploy a new post

```sh
hugo new content post/my-post.md
```

Edit the post and run `hugo server --noBuildLock` to preview it. Commit the source changes and push to `main` to deploy.
