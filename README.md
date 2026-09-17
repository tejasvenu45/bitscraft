# BITSCRAFT website

A responsive Next.js (JavaScript) company site built with Tailwind CSS. It uses an original generated hero image and CSS motion with reduced-motion support.

## Run locally

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. For a production check, run `pnpm build` and `pnpm preview`. The build produces a complete static website in `out/`.

## GitHub

This folder is a Git repository ready for your remote. Create an empty repository on GitHub, then run from this folder:

```bash
git remote add origin https://github.com/YOUR-USERNAME/bitscraft.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub account name, and use the repository URL GitHub provides. `node_modules/`, `.next/`, and `out/` are ignored because they can be rebuilt from the committed source and lockfile.

## GoDaddy Web Hosting (cPanel)

This project is statically exported, so it does not require a running Node.js server. Build it with `pnpm build`, then upload **the contents of `out/`** to your domain's web root in GoDaddy File Manager (usually `public_html/` for a primary domain). Keep the `_next/` folder alongside `index.html` and the image assets. For a large upload, ZIP the *contents* of `out/`, upload the ZIP, and extract it in the web root. Do not upload the source project or `node_modules/` to the web root.

If your GoDaddy product is Website Builder rather than Web Hosting (cPanel), it may not provide the same file root. Confirm the product type before uploading. After upload, check the domain, mobile layout, images, and contact links. Any future site changes require a new `pnpm build` and replacement of the exported files.

## Content and contact

The service details and contact information are based on the supplied BITSCRAFT company profile. Client names in the site include those supplied in the request. Contact actions use `mailto:` and `tel:` links, so no server-side form setup is needed.

The hero image is a generated asset at `public/images/infrastructure-hero.png`. The original generation prompt was: “Photorealistic natural editorial image for a premium Indian IT infrastructure and security systems website; immaculate enterprise server and network racks, neat fiber and copper patch cables, dark graphite, warm amber indicator lights, cinematic realistic photography, subject on the right, negative space on the left; no logos or text.” Built-in image generation was used.

The header, footer, and favicon use an SVG recreation of the embedded logo on pages 2–3 of the company profile. The full-resolution-independent lockup is available at `public/images/bitscraft-logo.svg`.

The two new illustrated solutions use original generated WebP assets in `public/images/`. The AV surveillance prompt described a professional security control room with monitoring displays. The network switches prompt described an enterprise switch rack with neatly dressed patch cables. Both were produced with built-in image generation.

Public logo files in the client marquee are saved locally from Wikimedia Commons: [BEL](https://commons.wikimedia.org/wiki/File:Bel_logo.jpg), [Larsen & Toubro](https://commons.wikimedia.org/wiki/File:Larsen-%26-Toubro-Logo.svg), [ISRO](https://commons.wikimedia.org/wiki/File:Indian_Space_Research_Organisation_Logo.svg), and [HSFC](https://commons.wikimedia.org/wiki/File:HSFC_ISRO_logo.png). Other clients use clear text labels rather than a potentially incorrect or outdated image.
