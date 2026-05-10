/* generator.js - Professional Theme Generation */

const Generator = {
    getTemplateHTML(theme, data) {
        const templates = {
            modern: this.modernTemplate,
            professional: this.professionalTemplate,
            creative: this.creativeTemplate
        };
        const templateFunc = templates[theme] || templates.modern;
        return templateFunc(data);
    },

    modernTemplate(data) {
        return `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>${data.fullName} | Software Engineer</title>
                <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
                <style>
                    :root { 
                        --primary: ${data.primaryColor || '#4F46E5'};
                        --bg: #0f172a;
                        --surface: rgba(30, 41, 59, 0.7);
                        --text: #f8fafc;
                        --text-muted: #94a3b8;
                        --ease: cubic-bezier(0.4, 0, 0.2, 1);
                    }
                    body { 
                        font-family: 'Inter', sans-serif; 
                        background: radial-gradient(circle at top right, #1e293b, #0f172a); 
                        color: var(--text); 
                        margin: 0; 
                        line-height: 1.7; 
                    }
                    h1, h2, h3 { font-family: 'Outfit', sans-serif; margin: 0; }
                    .container { max-width: 900px; margin: 0 auto; padding: 120px 40px; }
                    header { text-align: center; margin-bottom: 100px; }
                    .profile-img { 
                        width: 140px; 
                        height: 140px; 
                        border-radius: 50%; 
                        margin: 0 auto 32px; 
                        display: block; 
                        border: 4px solid var(--primary);
                        box-shadow: 0 0 40px rgba(79, 70, 229, 0.2);
                        object-fit: cover;
                    }

                    h1 { font-size: 4rem; letter-spacing: -2px; line-height: 1; margin-bottom: 20px; }
                    .role { font-size: 1.5rem; color: var(--primary); font-weight: 600; margin-bottom: 32px; }
                    .bio { font-size: 1.2rem; color: var(--text-muted); max-width: 600px; margin: 0 auto; }
                    
                    section { margin-bottom: 100px; }
                    h2 { font-size: 1.8rem; margin-bottom: 48px; display: flex; align-items: center; gap: 20px; opacity: 0.9; }
                    h2::after { content: ''; flex: 1; height: 1px; background: linear-gradient(to right, rgba(255,255,255,0.2), transparent); }
                    
                    .project-card { 
                        background: var(--surface); 
                        backdrop-filter: blur(10px);
                        border: 1px solid rgba(255,255,255,0.1); 
                        padding: 40px; 
                        border-radius: 24px; 
                        margin-bottom: 32px; 
                        transition: all 0.4s var(--ease); 
                    }
                    .project-card:hover { 
                        border-color: var(--primary); 
                        transform: translateY(-8px) scale(1.02);
                        box-shadow: 0 20px 40px rgba(0,0,0,0.3);
                    }
                    .project-title { font-size: 1.5rem; margin-bottom: 12px; color: var(--primary); }
                    
                    .exp-item { display: grid; grid-template-columns: 160px 1fr; gap: 40px; margin-bottom: 48px; }
                    .exp-date { color: var(--text-muted); font-size: 0.9rem; font-weight: 500; padding-top: 4px; }
                    .exp-company { font-weight: 700; font-size: 1.25rem; margin-bottom: 6px; }
                    .exp-role { color: var(--text-muted); font-size: 1.1rem; }
                    
                    .skills { display: flex; flex-wrap: wrap; gap: 12px; }
                    .skill-tag { 
                        background: rgba(255,255,255,0.05); 
                        border: 1px solid rgba(255,255,255,0.1); 
                        padding: 8px 18px; 
                        border-radius: 12px; 
                        font-size: 0.9rem; 
                        font-weight: 600; 
                        color: var(--primary); 
                        transition: 0.3s;
                    }
                    .skill-tag:hover { background: var(--primary); color: white; }
                    
                    footer { 
                        text-align: center; 
                        color: var(--text-muted); 
                        font-size: 0.9rem; 
                        border-top: 1px solid rgba(255,255,255,0.1); 
                        padding: 60px 0; 
                        margin-top: 80px;
                    }
                    a { color: var(--primary); text-decoration: none; font-weight: 600; }
                </style>

            </head>
            <body>
                <div class="container">
                    <header>
                        ${data.profileImg ? `<img src="${data.profileImg}" class="profile-img" alt="${data.fullName}">` : ''}
                        <h1>${data.fullName}</h1>
                        <div class="role">${data.title}</div>
                        <p class="bio">${data.bio}</p>
                        <div style="margin-top: 24px; display: flex; gap: 16px; justify-content: center; font-size: 0.9rem;">
                            <a href="mailto:${data.email}">${data.email}</a>
                            ${data.phone ? `<span>&bull;</span> <span>${data.phone}</span>` : ''}
                            ${data.github ? `<span>&bull;</span> <a href="${data.github}" target="_blank">GitHub</a>` : ''}
                            ${data.linkedin ? `<span>&bull;</span> <a href="${data.linkedin}" target="_blank">LinkedIn</a>` : ''}
                        </div>
                    </header>


                    ${data.projects && data.projects.length ? `
                    <section>
                        <h2>Selected Work</h2>
                        ${data.projects.map(p => `
                            <div class="project-card">
                                <h3 class="project-title">${p.name}</h3>
                                <p style="color: var(--text-muted); margin-bottom: 16px;">${p.desc}</p>
                                ${p.link ? `<a href="${p.link}">View Project →</a>` : ''}
                            </div>
                        `).join('')}
                    </section>
                    ` : ''}

                    ${data.experience && data.experience.length ? `
                    <section>
                        <h2>Experience</h2>
                        ${data.experience.map(e => `
                            <div class="exp-item">
                                <div class="exp-date">${e.duration}</div>
                                <div>
                                    <div class="exp-company">${e.company}</div>
                                    <div class="exp-role">${e.role}</div>
                                </div>
                            </div>
                        `).join('')}
                    </section>
                    ` : ''}

                    ${data.education && data.education.length ? `
                    <section>
                        <h2>Education</h2>
                        ${data.education.map(e => `
                            <div class="exp-item">
                                <div class="exp-date">${e.year}</div>
                                <div>
                                    <div class="exp-company">${e.school}</div>
                                    <div class="exp-role">${e.degree}</div>
                                </div>
                            </div>
                        `).join('')}
                    </section>
                    ` : ''}

                    ${data.skills && data.skills.length ? `
                    <section>
                        <h2>Expertise</h2>
                        <div class="skills">
                            ${data.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
                        </div>
                    </section>
                    ` : ''}

                    <footer>
                        &copy; ${new Date().getFullYear()} ${data.fullName}. Built with PortfolioDeveloper.
                    </footer>

                </div>
            </body>
            </html>
        `;
    },

    professionalTemplate(data) {
        return `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>${data.fullName} | Portfolio</title>
                <link href="https://fonts.googleapis.com/css2?family=Syne:wght@800&family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500&display=swap" rel="stylesheet">
                <style>
                    :root { 
                        --primary: ${data.primaryColor || '#000'}; 
                        --bg: #fdfdfd;
                        --text: #000;
                        --border: 3px solid #000;
                    }
                    * { box-sizing: border-box; }
                    body { 
                        font-family: 'Inter', sans-serif; 
                        background: var(--bg); 
                        color: var(--text); 
                        margin: 0; 
                        line-height: 1.5; 
                        font-size: 1rem; 
                    }
                    .container { max-width: 900px; margin: 0 auto; padding: 60px 24px; }
                    
                    header {
                        border: var(--border);
                        padding: 40px;
                        margin-bottom: 40px;
                        background: #fff;
                        box-shadow: 8px 8px 0px var(--primary);
                    }
                    
                    h1 { 
                        font-family: 'Syne', sans-serif; 
                        font-size: 3rem; 
                        margin: 0; 
                        text-transform: uppercase;
                        line-height: 0.9;
                        color: var(--text);
                    }
                    
                    .title-tag {
                        display: inline-block;
                        background: var(--primary);
                        color: #fff;
                        padding: 4px 12px;
                        font-family: 'Space Grotesk', sans-serif;
                        font-weight: 700;
                        text-transform: uppercase;
                        margin-top: 12px;
                        font-size: 0.9rem;
                    }

                    .contact-bar {
                        margin-top: 32px;
                        display: flex;
                        flex-wrap: wrap;
                        gap: 20px;
                        font-family: 'Space Grotesk', sans-serif;
                        font-weight: 700;
                        font-size: 0.85rem;
                        text-transform: uppercase;
                    }
                    .contact-bar a { color: inherit; text-decoration: none; border-bottom: 2px solid var(--primary); }

                    section { margin-bottom: 60px; }
                    
                    h2 { 
                        font-family: 'Syne', sans-serif; 
                        font-size: 1.8rem; 
                        text-transform: uppercase; 
                        background: var(--text);
                        color: #fff;
                        display: inline-block;
                        padding: 8px 24px;
                        margin-bottom: 32px;
                        transform: rotate(-1deg);
                    }

                    .bio {
                        font-size: 1.2rem;
                        font-weight: 500;
                        margin-bottom: 40px;
                        line-height: 1.4;
                        max-width: 700px;
                    }

                    .grid {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 32px;
                    }

                    .card {
                        border: var(--border);
                        padding: 24px;
                        background: #fff;
                        transition: 0.2s;
                        position: relative;
                    }
                    .card:hover {
                        transform: translate(-4px, -4px);
                        box-shadow: 8px 8px 0px var(--primary);
                    }
                    
                    .card-title {
                        font-family: 'Syne', sans-serif;
                        font-size: 1.4rem;
                        margin: 0 0 12px 0;
                        text-transform: uppercase;
                    }
                    
                    .card-meta {
                        font-family: 'Space Grotesk', sans-serif;
                        font-weight: 700;
                        font-size: 0.8rem;
                        color: var(--primary);
                        margin-bottom: 8px;
                        text-transform: uppercase;
                    }

                    .skills-flex {
                        display: flex;
                        flex-wrap: wrap;
                        gap: 12px;
                    }
                    .skill-box {
                        border: 2px solid #000;
                        padding: 8px 16px;
                        font-family: 'Space Grotesk', sans-serif;
                        font-weight: 700;
                        text-transform: uppercase;
                        font-size: 0.9rem;
                    }

                    footer {
                        border-top: var(--border);
                        padding: 40px 0;
                        text-align: center;
                        font-family: 'Space Grotesk', sans-serif;
                        font-weight: 700;
                        text-transform: uppercase;
                        font-size: 0.8rem;
                        letter-spacing: 2px;
                    }

                    @media (max-width: 768px) {
                        .grid { grid-template-columns: 1fr; }
                        h1 { font-size: 2.2rem; }
                        .container { padding: 40px 20px; }
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <header>
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 24px;">
                            <div>
                                <h1>${data.fullName}</h1>
                                <div class="title-tag">${data.title}</div>
                            </div>
                            ${data.profileImg ? `<img src="${data.profileImg}" style="width: 120px; height: 120px; border: var(--border); object-fit: cover;" alt="${data.fullName}">` : ''}
                        </div>
                        
                        <div class="contact-bar">
                            <a href="mailto:${data.email}">${data.email}</a>
                            ${data.phone ? `<span>${data.phone}</span>` : ''}
                            ${data.github ? `<a href="${data.github}" target="_blank">GITHUB</a>` : ''}
                            ${data.linkedin ? `<a href="${data.linkedin}" target="_blank">LINKEDIN</a>` : ''}
                        </div>
                    </header>

                    <div class="bio">${data.bio}</div>

                    <section>
                        <h2>Work Experience</h2>
                        <div class="grid">
                            ${data.experience.map(e => `
                                <div class="card">
                                    <div class="card-meta">${e.duration}</div>
                                    <h3 class="card-title">${e.company}</h3>
                                    <div style="font-weight: 700; margin-bottom: 8px;">${e.role}</div>
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    <section>
                        <h2>Featured Projects</h2>
                        <div class="grid">
                            ${data.projects.map(p => `
                                <div class="card">
                                    <h3 class="card-title">${p.name}</h3>
                                    <p style="font-size: 0.9rem; margin-bottom: 16px; opacity: 0.8;">${p.desc}</p>
                                    ${p.link ? `<a href="${p.link}" style="font-weight: 700; color: var(--primary); text-decoration: none; border-bottom: 2px solid var(--primary);">VIEW PROJECT →</a>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    <section>
                        <h2>Education</h2>
                        <div class="grid">
                            ${data.education.map(e => `
                                <div class="card">
                                    <div class="card-meta">${e.year}</div>
                                    <h3 class="card-title">${e.school}</h3>
                                    <div style="font-weight: 700;">${e.degree}</div>
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    <section>
                        <h2>Expertise</h2>
                        <div class="skills-flex">
                            ${data.skills.map(s => `<div class="skill-box">${s}</div>`).join('')}
                        </div>
                    </section>

                    <footer>
                        &copy; ${new Date().getFullYear()} ${data.fullName} // BUILT WITH PORTFOLIO DEVELOPER
                    </footer>
                </div>
            </body>
            </html>
        `;
    },


    creativeTemplate(data) {
        const primary = data.primaryColor || '#4F46E5';
        return `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>${data.fullName} | Portfolio</title>
                <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&family=Inter:wght@400;500&display=swap" rel="stylesheet">
                <style>
                    :root { 
                        --primary: ${primary}; 
                        --bg: #0a0a0a;
                        --text: #ffffff;
                        --text-muted: #a0a0a0;
                        --border: 1px solid rgba(255,255,255,0.1);
                    }
                    * { box-sizing: border-box; margin: 0; padding: 0; }
                    body { 
                        font-family: 'Inter', sans-serif; 
                        background: var(--bg); 
                        color: var(--text); 
                        line-height: 1.6;
                        -webkit-font-smoothing: antialiased;
                    }
                    
                    .container { max-width: 1200px; margin: 0 auto; padding: 0 40px; }

                    /* Header */
                    header {
                        padding: 80px 0;
                        display: flex;
                        justify-content: space-between;
                        align-items: flex-end;
                        border-bottom: var(--border);
                        margin-bottom: 80px;
                    }
                    .brand { font-family: 'Outfit', sans-serif; font-size: 1.2rem; font-weight: 700; letter-spacing: -0.5px; }
                    .nav-links { display: flex; gap: 40px; font-size: 0.9rem; font-weight: 500; }
                    .nav-links a { color: var(--text-muted); text-decoration: none; transition: 0.3s; }
                    .nav-links a:hover { color: #fff; }

                    /* Hero */
                    .hero { margin-bottom: 120px; }
                    h1 { 
                        font-family: 'Outfit', sans-serif; 
                        font-size: clamp(2.5rem, 6vw, 4.5rem); 
                        font-weight: 700; 
                        line-height: 1.1; 
                        margin-bottom: 32px;
                        letter-spacing: -2px;
                    }
                    .hero-meta { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; }
                    .hero-title { font-size: 1.25rem; font-weight: 500; color: var(--primary); margin-bottom: 16px; }
                    .hero-bio { font-size: 1.1rem; color: var(--text-muted); max-width: 500px; }
                    
                    /* Sections */
                    section { padding: 80px 0; border-top: var(--border); }
                    .section-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 60px; }
                    .section-num { font-family: 'Outfit', sans-serif; font-size: 0.8rem; color: var(--text-muted); }
                    h2 { font-family: 'Outfit', sans-serif; font-size: 2rem; font-weight: 600; }

                    /* Projects */
                    .project-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
                    .project-card { 
                        text-decoration: none; 
                        color: inherit; 
                        display: block; 
                        padding: 32px; 
                        background: #111; 
                        border: var(--border);
                        transition: 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    }
                    .project-card:hover { transform: translateY(-8px); border-color: var(--primary); background: #161616; }
                    .proj-name { font-family: 'Outfit', sans-serif; font-size: 1.5rem; font-weight: 600; margin-bottom: 12px; }
                    .proj-desc { font-size: 0.95rem; color: var(--text-muted); margin-bottom: 24px; }
                    .proj-link { font-size: 0.8rem; font-weight: 600; text-transform: uppercase; color: var(--primary); letter-spacing: 1px; }

                    /* Lists */
                    .list-item { 
                        display: grid; 
                        grid-template-columns: 140px 1fr 140px; 
                        padding: 32px 0; 
                        border-bottom: 1px solid rgba(255,255,255,0.05); 
                        align-items: center;
                    }
                    .list-item:last-child { border-bottom: none; }
                    .list-date { color: var(--text-muted); font-size: 0.9rem; }
                    .list-title { font-size: 1.2rem; font-weight: 600; }
                    .list-sub { color: var(--text-muted); font-size: 1rem; text-align: right; }

                    /* Skills */
                    .skills-flex { display: flex; flex-wrap: wrap; gap: 12px; }
                    .skill-tag { 
                        background: #1a1a1a; 
                        border: var(--border); 
                        padding: 8px 16px; 
                        font-size: 0.9rem; 
                        font-weight: 500;
                        transition: 0.3s;
                    }
                    .skill-tag:hover { background: var(--primary); border-color: var(--primary); }

                    footer { padding: 120px 0 60px; display: flex; justify-content: space-between; align-items: center; color: var(--text-muted); font-size: 0.9rem; }
                    .footer-brand { color: #fff; font-weight: 700; }

                    @media (max-width: 768px) {
                        .container { padding: 0 24px; }
                        header { padding: 40px 0; }
                        .hero-meta { grid-template-columns: 1fr; gap: 32px; }
                        .project-grid { grid-template-columns: 1fr; }
                        .list-item { grid-template-columns: 1fr; gap: 8px; }
                        .list-sub { text-align: left; }
                        h1 { font-size: 3rem; }
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <header>
                        <div class="brand">${data.fullName.split(' ').map(n => n[0]).join('')} / PORTFOLIO</div>
                        <div class="nav-links">
                            <a href="mailto:${data.email}">CONTACT</a>
                            ${data.github ? `<a href="${data.github}" target="_blank">GITHUB</a>` : ''}
                        </div>
                    </header>

                    <section class="hero" style="border-top: none;">
                        <h1>Creating digital experiences that matter.</h1>
                        <div class="hero-meta">
                            <div>
                                <div class="hero-title">${data.title}</div>
                                <div class="hero-bio">${data.bio}</div>
                            </div>
                            <div style="display: flex; justify-content: flex-end;">
                                ${data.profileImg ? `<img src="${data.profileImg}" style="width: 140px; height: 140px; border-radius: 4px; object-fit: cover; filter: grayscale(1);" alt="${data.fullName}">` : ''}
                            </div>
                        </div>
                    </section>

                    ${data.projects && data.projects.length ? `
                    <section id="works">
                        <div class="section-header">
                            <h2>Featured Projects</h2>
                            <span class="section-num">01</span>
                        </div>
                        <div class="project-grid">
                            ${data.projects.map(p => `
                                <a href="${p.link || '#'}" class="project-card">
                                    <div class="proj-name">${p.name}</div>
                                    <p class="proj-desc">${p.desc}</p>
                                    <div class="proj-link">View Project &rarr;</div>
                                </a>
                            `).join('')}
                        </div>
                    </section>
                    ` : ''}

                    ${data.experience && data.experience.length ? `
                    <section id="experience">
                        <div class="section-header">
                            <h2>Experience</h2>
                            <span class="section-num">02</span>
                        </div>
                        <div class="experience-list">
                            ${data.experience.map(e => `
                                <div class="list-item">
                                    <div class="list-date">${e.duration}</div>
                                    <div class="list-title">${e.company}</div>
                                    <div class="list-sub">${e.role}</div>
                                </div>
                            `).join('')}
                        </div>
                    </section>
                    ` : ''}

                    ${data.education && data.education.length ? `
                    <section id="education">
                        <div class="section-header">
                            <h2>Education</h2>
                            <span class="section-num">03</span>
                        </div>
                        <div class="education-list">
                            ${data.education.map(e => `
                                <div class="list-item">
                                    <div class="list-date">${e.year}</div>
                                    <div class="list-title">${e.school}</div>
                                    <div class="list-sub">${e.degree}</div>
                                </div>
                            `).join('')}
                        </div>
                    </section>
                    ` : ''}

                    ${data.skills && data.skills.length ? `
                    <section id="skills">
                        <div class="section-header">
                            <h2>Expertise</h2>
                            <span class="section-num">04</span>
                        </div>
                        <div class="skills-flex">
                            ${data.skills.map(s => `
                                <div class="skill-tag">${s}</div>
                            `).join('')}
                        </div>
                    </section>
                    ` : ''}

                    <footer>
                        <div>&copy; ${new Date().getFullYear()} <span class="footer-brand">${data.fullName}</span></div>
                        <div style="display: flex; gap: 24px;">
                            ${data.linkedin ? `<a href="${data.linkedin}" target="_blank" style="color: inherit; text-decoration: none;">LINKEDIN</a>` : ''}
                            <a href="mailto:${data.email}" style="color: inherit; text-decoration: none;">EMAIL</a>
                        </div>
                    </footer>
                </div>
            </body>
            </html>
        `;
    },
    downloadJSON() {
        const data = Builder.getData();
        const blob = new Blob([JSON.stringify(data, null, 4)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${data.fullName.replace(/\s+/g, '_')}_Data.json`;
        a.click();
        App.showToast('Raw data exported successfully.', 'success');
    },


    downloadHTML() {

        const data = Builder.getData();
        const html = this.getTemplateHTML(data.theme, data);
        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${data.fullName.replace(/\s+/g, '_')}_Portfolio.html`;
        a.click();
        App.showToast('Production file downloaded successfully.', 'success');
    },

    downloadZip() {
        const data = Builder.getData();
        const html = this.getTemplateHTML(data.theme, data);
        const zip = new JSZip();
        zip.file("index.html", html);
        zip.file("README.txt", `Portfolio generated by PortfolioDeveloper for ${data.fullName}.\nGenerated on: ${new Date().toLocaleString()}\nTheme: ${data.theme}`);
        zip.generateAsync({ type: "blob" }).then(function(content) {
            saveAs(content, `${data.fullName.replace(/\s+/g, '_')}_Bundle.zip`);
            App.showToast('ZIP Bundle generated and downloaded.', 'success');
        }).catch(err => {
            console.error(err);
            App.showToast('Error generating bundle.', 'error');
        });
    },

    downloadAllThemes() {
        const data = Builder.getData();
        const zip = new JSZip();
        
        const modernHtml = this.modernTemplate(data);
        const professionalHtml = this.professionalTemplate(data);
        const creativeHtml = this.creativeTemplate(data);
        
        zip.file("portfolio_modern.html", modernHtml);
        zip.file("portfolio_professional.html", professionalHtml);
        zip.file("portfolio_creative.html", creativeHtml);
        zip.file("README.txt", `PortfolioDeveloper - Multi-Theme Export\n\nIncluded Files:\n1. portfolio_modern.html\n2. portfolio_professional.html\n3. portfolio_creative.html\n\nGenerated for: ${data.fullName}\nDate: ${new Date().toLocaleString()}`);
        
        zip.generateAsync({ type: "blob" }).then(function(content) {
            saveAs(content, `${data.fullName.replace(/\s+/g, '_')}_All_Themes.zip`);
            App.showToast('All 3 themes have been bundled and downloaded!', 'success');
        }).catch(err => {
            console.error(err);
            App.showToast('Error generating multi-theme bundle.', 'error');
        });
    },


    launchPortfolio() {
        const data = Builder.getData();
        const html = this.getTemplateHTML(data.theme, data);
        const newWindow = window.open();
        if (newWindow) {
            newWindow.document.open();
            newWindow.document.write(html);
            newWindow.document.close();
        } else {
            App.showToast('Popup blocked! Please allow popups to view your portfolio.', 'warning');
        }
    }
};

