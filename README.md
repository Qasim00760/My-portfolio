# Muhammad Qasim | Portfolio

Personal portfolio of Muhammad Qasim, Full Stack AI Developer from Karak, Pakistan.

Live site: [qasim.devsil.com](https://qasim.devsil.com)

![Portfolio home page](./website-demo-image/desktop.png)

## What is on the site

- 30 projects in six tabs: Data Analytics, Machine Learning, Computer Vision, Generative AI, AI Agents and AI Automation
- A live demo and source code link for each project
- Services, education, certification and contact details
- A downloadable CV
- A small assistant that answers questions about the projects, skills and contact details, running in the browser from the site's own data

## Built with

HTML, CSS and plain JavaScript, hosted on GitHub Pages with a custom domain. The project cards are generated from `data/projects.js`, so adding a project means adding one entry there and one cover image in `assets/images`.

## Project structure

```
index.html              page layout and content
assets/css/style.css    styles, light and dark theme
assets/js/script.js     project tabs, theme switch and the site assistant
data/projects.js        list of projects shown on the site
assets/images/          project cover images
assets/cv/              CV in PDF
service-worker.js       offline cache
```

## Run locally

```bash
git clone https://github.com/Qasim00760/My-portfolio.git
cd My-portfolio
python -m http.server 8000
```

Then open http://localhost:8000.

## Contact

- Email: qasimktk160@gmail.com
- LinkedIn: [linkedin.com/in/qasim-learnai](https://www.linkedin.com/in/qasim-learnai)
- GitHub: [github.com/Qasim00760](https://github.com/Qasim00760)

The original layout started from the open source vCard template by codewithsadee (MIT License).
