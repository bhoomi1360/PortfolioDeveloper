function collectFormData() {
    const education = [];
    document.querySelectorAll('.education-item').forEach(item => {
        const degree = item.querySelector('.edu-degree')?.value || '';
        const college = item.querySelector('.edu-college')?.value || '';
        const year = item.querySelector('.edu-year')?.value || '';
        const cgpa = item.querySelector('.edu-cgpa')?.value || '';
        
        if (degree || college || year || cgpa) {
            education.push({ degree, college, year, cgpa });
        }
    });

    const projects = [];
    document.querySelectorAll('.project-item').forEach(item => {
        const title = item.querySelector('.project-title')?.value || '';
        const description = item.querySelector('.project-desc')?.value || '';
        const technologies = item.querySelector('.project-tech')?.value || '';
        const link = item.querySelector('.project-link')?.value || '';
        
        if (title || description || technologies) {
            projects.push({ title, description, technologies, link });
        }
    });

    const experience = [];
    document.querySelectorAll('.experience-item').forEach(item => {
        const company = item.querySelector('.exp-company')?.value || '';
        const role = item.querySelector('.exp-role')?.value || '';
        const duration = item.querySelector('.exp-duration')?.value || '';
        const description = item.querySelector('.exp-desc')?.value || '';
        
        if (company || role || duration) {
            experience.push({ company, role, duration, description });
        }
    });

    return {
        fullName: document.getElementById('fullName').value,
        tagline: document.getElementById('tagline').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        location: document.getElementById('location').value,
        about: document.getElementById('about').value,
        objective: document.getElementById('objective').value,
        technicalSkills: document.getElementById('technicalSkills').value,
        softSkills: document.getElementById('softSkills').value,
        skillLevel: document.getElementById('skillLevel').value,
        profileImage: document.getElementById('profileImage').dataset.imageData || '',
        education: education,
        projects: projects,
        experience: experience,
        github: document.getElementById('github').value,
        linkedin: document.getElementById('linkedin').value,
        twitter: document.getElementById('twitter').value,
        themeColor: document.getElementById('themeColor').value,
        fontFamily: document.getElementById('fontFamily').value,
        darkMode: document.getElementById('darkMode').checked
    };
}

function validateFormData(formData) {
    if (!formData.fullName.trim()) {
        showNotification('Full name is required', 'error');
        return false;
    }
    if (!formData.tagline.trim()) {
        showNotification('Professional tagline is required', 'error');
        return false;
    }
    if (!validateEmail(formData.email)) {
        showNotification('Valid email is required', 'error');
        return false;
    }
    if (!formData.technicalSkills.trim()) {
        showNotification('At least one technical skill is required', 'error');
        return false;
    }
    return true;
}

function loadSavedData() {
    const theme = window.location.pathname.split('/')[1];
    const savedData = getFormData(theme);
    
    if (savedData) {
        document.getElementById('fullName').value = savedData.fullName || '';
        document.getElementById('tagline').value = savedData.tagline || '';
        document.getElementById('email').value = savedData.email || '';
        document.getElementById('phone').value = savedData.phone || '';
        document.getElementById('location').value = savedData.location || '';
        document.getElementById('about').value = savedData.about || '';
        document.getElementById('objective').value = savedData.objective || '';
        document.getElementById('technicalSkills').value = savedData.technicalSkills || '';
        document.getElementById('softSkills').value = savedData.softSkills || '';
        document.getElementById('skillLevel').value = savedData.skillLevel || '60';
        document.getElementById('themeColor').value = savedData.themeColor || '#ff6b6b';
        document.getElementById('fontFamily').value = savedData.fontFamily || 'Arial';
        document.getElementById('darkMode').checked = savedData.darkMode || false;
        document.getElementById('skillLevelValue').textContent = savedData.skillLevel || '60';
        
        if (savedData.profileImage) {
            document.getElementById('profileImage').dataset.imageData = savedData.profileImage;
        }
        
        document.getElementById('github').value = savedData.github || '';
        document.getElementById('linkedin').value = savedData.linkedin || '';
        document.getElementById('twitter').value = savedData.twitter || '';
        
        if (savedData.education && savedData.education.length > 0) {
            const educationFields = document.getElementById('educationFields');
            educationFields.innerHTML = '';
            savedData.education.forEach((edu, index) => {
                educationFields.innerHTML += `
                    <div class="education-item">
                        <div class="form-group-inline">
                            <div class="form-group">
                                <label>Degree</label>
                                <input type="text" class="edu-degree" value="${edu.degree}" placeholder="B.Tech, M.Sc, etc.">
                            </div>
                            <div class="form-group">
                                <label>College Name</label>
                                <input type="text" class="edu-college" value="${edu.college}" placeholder="University/College">
                            </div>
                        </div>
                        <div class="form-group-inline">
                            <div class="form-group">
                                <label>Year</label>
                                <input type="number" class="edu-year" value="${edu.year}" placeholder="2024" min="2000" max="2030">
                            </div>
                            <div class="form-group">
                                <label>CGPA</label>
                                <input type="text" class="edu-cgpa" value="${edu.cgpa}" placeholder="8.5">
                            </div>
                        </div>
                    </div>
                `;
            });
        }
        
        if (savedData.projects && savedData.projects.length > 0) {
            const projectFields = document.getElementById('projectsFields');
            projectFields.innerHTML = '';
            savedData.projects.forEach((proj, index) => {
                projectFields.innerHTML += `
                    <div class="project-item">
                        <div class="form-group">
                            <label>Project Title</label>
                            <input type="text" class="project-title" value="${proj.title}" placeholder="My Awesome Project">
                        </div>
                        <div class="form-group">
                            <label>Description</label>
                            <textarea class="project-desc" rows="2" placeholder="Project description...">${proj.description}</textarea>
                        </div>
                        <div class="form-group-inline">
                            <div class="form-group">
                                <label>Technologies</label>
                                <input type="text" class="project-tech" value="${proj.technologies}" placeholder="React, Node.js, MongoDB">
                            </div>
                            <div class="form-group">
                                <label>Project Link</label>
                                <input type="url" class="project-link" value="${proj.link}" placeholder="https://...">
                            </div>
                        </div>
                    </div>
                `;
            });
        }
        
        if (savedData.experience && savedData.experience.length > 0) {
            const experienceFields = document.getElementById('experienceFields');
            experienceFields.innerHTML = '';
            savedData.experience.forEach((exp, index) => {
                experienceFields.innerHTML += `
                    <div class="experience-item">
                        <div class="form-group-inline">
                            <div class="form-group">
                                <label>Company Name</label>
                                <input type="text" class="exp-company" value="${exp.company}" placeholder="Company Name">
                            </div>
                            <div class="form-group">
                                <label>Role</label>
                                <input type="text" class="exp-role" value="${exp.role}" placeholder="Job Title">
                            </div>
                        </div>
                        <div class="form-group">
                            <label>Duration</label>
                            <input type="text" class="exp-duration" value="${exp.duration}" placeholder="Jan 2023 - Present">
                        </div>
                        <div class="form-group">
                            <label>Description</label>
                            <textarea class="exp-desc" rows="2" placeholder="Job description...">${exp.description}</textarea>
                        </div>
                    </div>
                `;
            });
        }
    }
    
    updateLivePreview();
}

function updateLivePreview() {
    const name = document.getElementById('fullName').value || 'Your Name';
    const tagline = document.getElementById('tagline').value || 'Your Professional Tagline';
    const skills = document.getElementById('technicalSkills').value.split(',').map(s => s.trim()).filter(s => s);
    
    document.getElementById('previewName').textContent = name;
    document.getElementById('previewTagline').textContent = tagline;
    
    const skillsHtml = skills.slice(0, 4).map(skill => 
        `<span class="preview-skill-tag">${skill}</span>`
    ).join('');
    document.getElementById('previewSkills').innerHTML = skillsHtml || '<p style="color: #999;">No skills added yet</p>';
    
    const profileImageData = document.getElementById('profileImage').dataset.imageData;
    const placeholderEl = document.querySelector('.preview-avatar-placeholder');
    
    if (profileImageData && placeholderEl) {
        let imgEl = document.querySelector('.preview-avatar-image');
        if (!imgEl) {
            imgEl = document.createElement('img');
            imgEl.className = 'preview-avatar-image';
            placeholderEl.parentNode.insertBefore(imgEl, placeholderEl);
            placeholderEl.style.display = 'none';
        }
        imgEl.src = profileImageData;
        imgEl.style.display = 'block';
    } else if (placeholderEl) {
        placeholderEl.style.display = 'flex';
        const imgEl = document.querySelector('.preview-avatar-image');
        if (imgEl) {
            imgEl.style.display = 'none';
        }
    }
}

function addEducation() {
    const educationFields = document.getElementById('educationFields');
    const newEducation = document.createElement('div');
    newEducation.className = 'education-item';
    newEducation.innerHTML = `
        <div class="form-group-inline">
            <div class="form-group">
                <label>Degree</label>
                <input type="text" class="edu-degree" placeholder="B.Tech, M.Sc, etc.">
            </div>
            <div class="form-group">
                <label>College Name</label>
                <input type="text" class="edu-college" placeholder="University/College">
            </div>
        </div>
        <div class="form-group-inline">
            <div class="form-group">
                <label>Year</label>
                <input type="number" class="edu-year" placeholder="2024" min="2000" max="2030">
            </div>
            <div class="form-group">
                <label>CGPA</label>
                <input type="text" class="edu-cgpa" placeholder="8.5">
            </div>
        </div>
        <button type="button" class="btn btn-secondary" style="width: 100%; margin-top: 10px;" onclick="this.parentElement.remove()">Remove</button>
    `;
    educationFields.appendChild(newEducation);
}

function addProject() {
    const projectFields = document.getElementById('projectsFields');
    const newProject = document.createElement('div');
    newProject.className = 'project-item';
    newProject.innerHTML = `
        <div class="form-group">
            <label>Project Title</label>
            <input type="text" class="project-title" placeholder="My Awesome Project">
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea class="project-desc" rows="2" placeholder="Project description..."></textarea>
        </div>
        <div class="form-group-inline">
            <div class="form-group">
                <label>Technologies</label>
                <input type="text" class="project-tech" placeholder="React, Node.js, MongoDB">
            </div>
            <div class="form-group">
                <label>Project Link</label>
                <input type="url" class="project-link" placeholder="https://...">
            </div>
        </div>
        <button type="button" class="btn btn-secondary" style="width: 100%; margin-top: 10px;" onclick="this.parentElement.remove()">Remove</button>
    `;
    projectFields.appendChild(newProject);
}

function addExperience() {
    const experienceFields = document.getElementById('experienceFields');
    const newExperience = document.createElement('div');
    newExperience.className = 'experience-item';
    newExperience.innerHTML = `
        <div class="form-group-inline">
            <div class="form-group">
                <label>Company Name</label>
                <input type="text" class="exp-company" placeholder="Company Name">
            </div>
            <div class="form-group">
                <label>Role</label>
                <input type="text" class="exp-role" placeholder="Job Title">
            </div>
        </div>
        <div class="form-group">
            <label>Duration</label>
            <input type="text" class="exp-duration" placeholder="Jan 2023 - Present">
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea class="exp-desc" rows="2" placeholder="Job description..."></textarea>
        </div>
        <button type="button" class="btn btn-secondary" style="width: 100%; margin-top: 10px;" onclick="this.parentElement.remove()">Remove</button>
    `;
    experienceFields.appendChild(newExperience);
}

function handleImageUpload(e) {
    const file = e.target.files[0];
    if (file) {
        if (file.size > 5 * 1024 * 1024) {
            showNotification('Image size must be less than 5MB', 'error');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(event) {
            document.getElementById('profileImage').dataset.imageData = event.target.result;
            updateLivePreview();
            showNotification('Profile image updated!', 'success');
        };
        reader.readAsDataURL(file);
    }
}

function initializeThemeStyles() {
    const themeColor = document.getElementById('themeColor')?.value || '#ff6b6b';
    const fontFamily = document.getElementById('fontFamily')?.value || 'Arial';
    const darkMode = document.getElementById('darkMode')?.checked || false;
    
    const style = document.createElement('style');
    style.textContent = `
        :root {
            --user-primary: ${themeColor};
        }
        
        body {
            font-family: ${fontFamily}, sans-serif;
            ${darkMode ? 'background: #1a1a1a; color: #f0f0f0;' : ''}
        }
    `;
    document.head.appendChild(style);
}

function initializeFormElements() {
    const formElements = document.querySelectorAll('input, textarea, select');
    formElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.parentElement?.classList.add('focused');
        });
        element.addEventListener('blur', function() {
            this.parentElement?.classList.remove('focused');
        });
    });
}

window.addEventListener('load', function() {
    initializeThemeStyles();
    initializeFormElements();
    document.getElementById('themeColor')?.addEventListener('change', initializeThemeStyles);
    document.getElementById('fontFamily')?.addEventListener('change', initializeThemeStyles);
    document.getElementById('darkMode')?.addEventListener('change', initializeThemeStyles);
    updateLivePreview();
});
