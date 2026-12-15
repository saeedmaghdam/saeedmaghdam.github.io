# aghdam.nl

## Build the site

Install [Hugo Extended `0.170.1`](https://github.com/gohugoio/hugo/releases/tag/v0.170.1) and [Dart Sass `1.109.0`](https://github.com/sass/dart-sass/releases/tag/1.109.0) on your `PATH` to match CI. Initialize the pinned Anatole theme before your first build:

```sh
git submodule update --init
hugo --noBuildLock
```

Hugo writes the preview to `public/`. GitHub Actions builds pull requests and publishes `main` to GitHub Pages at `aghdam.nl`. The custom domain is configured in Pages settings and recorded in `static/CNAME`.

## Create and deploy a new post

```sh
hugo new content post/my-post.md
```

Edit the post and run `hugo server --noBuildLock` to preview it. Commit the source changes and push to `main` to deploy.
