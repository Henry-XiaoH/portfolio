# HU XIAO Portfolio

Senior Software Engineer Portfolio built with Astro and Tailwind CSS.

## 🚀 Live Site

**[View Portfolio](https://huxiao.github.io/portfolio)**

## 🛠️ Tech Stack

- **Framework**: [Astro](https://astro.build/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Deployment**: [GitHub Pages](https://pages.github.com/)

## 📄 Resume Files

- `HU_XIAO_Resume.pdf` - PDF Resume
- `HU_XIAO_Resume.docx` - Word Resume

## 🚀 Deployment

This site automatically deploys to GitHub Pages on every push to `main` branch via GitHub Actions.

### Manual Deployment

```bash
npm install
npm run build
```

Static files will be generated in `dist/` directory.

## 📝 Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` to view the site.

## 🔄 CI/CD

- Push to `main` branch triggers automatic deployment
- GitHub Actions workflow in `.github/workflows/deploy.yml`
