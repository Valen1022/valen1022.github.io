# Valen Ezekiel Oscar | Portfolio

Personal portfolio website: https://valen1022.github.io/

Plain HTML, CSS and JavaScript. There is no build step: open `index.html` to preview it.

## Structure

```
index.html            Main page
projects.html         All projects
css/style.css         Styles
js/main.js            Menu, sliders, lightbox, CV download
js/projects-data.js   Project content (edit this to add a project)
js/projects.js        Renders the project cards
js/certs.js           Certificate list and gallery
assets/
  about/              Photos under the hero
  work/               Work experience photos
  involvement/        Organization, event and volunteer photos
  projects/           Project images and the Belitung paper (PDF)
  certs/              Certificate images
  Valen-CV.pdf        File behind the "Download CV" buttons
```

## Common updates

- **CV:** replace `assets/Valen-CV.pdf` with a file of the same name.
- **Certificate:** add the image to `assets/certs/`, then add one line in `js/certs.js`.
- **Project:** add a block in `js/projects-data.js` and images in `assets/projects/` (`<id>-1.jpg`, `<id>-2.jpg`, `<id>-3.jpg`).
