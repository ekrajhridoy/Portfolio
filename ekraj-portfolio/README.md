# Portfolio
Run: `npm install`, then `npm run dev`. Check: `npm run build`.

## Structure
app/ (pages and contact API), components/, content/ (publications, projects, experience, blogs), data/ (profile, research, skills), public/ (photo, CV)

## Updating
- Publication: add an object to content/publications.json
- Project: add an object to content/projects.json (unique slug)
- Blog: add a .md file to content/blogs with title, date, category
- Experience or award: content/experience.json
- Links, intro, interests: data/profile.ts
- Photo or CV: replace public/photo.jpg or public/Ekraj_CV.pdf

## Environment variables
See .env.example.
