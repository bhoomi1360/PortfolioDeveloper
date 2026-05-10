/* builder.js - Professional Builder Logic */

const Builder = {
    currentStep: 1,
    totalSteps: 5,
    previewTimeout: null,

    init() {
        this.form = document.getElementById('portfolio-form');
        this.nextBtn = document.getElementById('next-btn');
        this.prevBtn = document.getElementById('prev-btn');
        this.savingIndicator = document.getElementById('saving-indicator');
        
        this.bindEvents();
        this.loadSavedData();
        this.updateStepUI();
        this.updatePreview();
    },

    bindEvents() {
        this.nextBtn.addEventListener('click', () => this.nextStep());
        this.prevBtn.addEventListener('click', () => this.prevStep());
        
        // Auto-save on input with debouncing
        this.form.addEventListener('input', (e) => {
            this.showSaving();
            this.saveData();
            
            clearTimeout(this.previewTimeout);
            this.previewTimeout = setTimeout(() => {
                this.updatePreview();
                this.hideSaving();
            }, 800);
        });

        // Device switching
        document.querySelectorAll('.device-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.device-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.setDevice(btn.dataset.device);
            });
        });

        // Theme selector change
        document.getElementById('theme-selector').addEventListener('change', () => this.updatePreview());

        // Step Navigation Click
        document.querySelectorAll('.step-nav-item').forEach(item => {
            item.addEventListener('click', () => {
                const targetStep = parseInt(item.dataset.step);
                // Allow jumping back or going forward only if current step is validated
                if (targetStep < this.currentStep || this.validateCurrentStep()) {
                    this.currentStep = targetStep;
                    this.updateStepUI();
                    const contentArea = document.querySelector('.builder-content');
                    if (contentArea) contentArea.scrollTo({ top: 0, behavior: 'smooth' });
                }
            });
        });
    },


    showSaving() {
        if (this.savingIndicator) this.savingIndicator.style.display = 'block';
    },

    hideSaving() {
        if (this.savingIndicator) this.savingIndicator.style.display = 'none';
    },

    nextStep() {
        if (this.validateCurrentStep()) {
            if (this.currentStep < this.totalSteps) {
                this.currentStep++;
                this.updateStepUI();
                const contentArea = document.querySelector('.builder-content');
                if (contentArea) contentArea.scrollTo({ top: 0, behavior: 'smooth' });
            }

        }
    },

    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateStepUI();
            const contentArea = document.querySelector('.builder-content');
            if (contentArea) contentArea.scrollTo({ top: 0, behavior: 'smooth' });
        }

    },

    validateCurrentStep() {
        const stepSection = document.querySelector(`.step-section[data-step="${this.currentStep}"]`);
        const inputs = stepSection.querySelectorAll('input[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('error');
                isValid = false;
                // Add error message if not present
                if (!input.nextElementSibling || !input.nextElementSibling.classList.contains('error-msg')) {
                    const msg = document.createElement('span');
                    msg.className = 'error-msg';
                    msg.textContent = 'This field is required';
                    msg.style.cssText = 'color: var(--clr-error); font-size: var(--t-xs); margin-top: 4px; display: block;';
                    input.parentNode.appendChild(msg);
                }
            } else {
                input.classList.remove('error');
                const msg = input.parentNode.querySelector('.error-msg');
                if (msg) msg.remove();
            }
        });

        return isValid;
    },

    updateStepUI() {
        document.querySelectorAll('.step-section').forEach(el => {
            el.classList.toggle('active', parseInt(el.dataset.step) === this.currentStep);
        });

        document.querySelectorAll('.step-nav-item').forEach(el => {
            const stepNum = parseInt(el.dataset.step);
            el.classList.toggle('active', stepNum === this.currentStep);
            el.classList.toggle('completed', stepNum < this.currentStep);
        });

        this.prevBtn.disabled = (this.currentStep === 1);
        this.nextBtn.textContent = (this.currentStep === this.totalSteps) ? 'Finish' : 'Continue';
        this.nextBtn.style.display = (this.currentStep === this.totalSteps) ? 'none' : 'inline-flex';
    },

    addExperience() {
        const container = document.getElementById('experience-list');
        const id = Date.now();
        const html = `
            <div class="dynamic-item" id="exp-${id}">
                <span class="remove-btn" onclick="Builder.removeItem('exp-${id}')">✕</span>
                <div class="form-group">
                    <label class="form-label">Company Name</label>
                    <input type="text" name="exp-company[]" class="form-control" placeholder="e.g. Google">
                </div>
                <div class="form-group">
                    <label class="form-label">Your Role</label>
                    <input type="text" name="exp-role[]" class="form-control" placeholder="e.g. UX Engineer">
                </div>
                <div class="form-group">
                    <label class="form-label">Duration</label>
                    <input type="text" name="exp-duration[]" class="form-control" placeholder="e.g. 2021 — Present">
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
        this.saveData();
    },

    addProject() {
        const container = document.getElementById('projects-list');
        const id = Date.now();
        const html = `
            <div class="dynamic-item" id="proj-${id}">
                <span class="remove-btn" onclick="Builder.removeItem('proj-${id}')">✕</span>
                <div class="form-group">
                    <label class="form-label">Project Name</label>
                    <input type="text" name="proj-name[]" class="form-control" placeholder="e.g. FinTech Dashboard">
                </div>
                <div class="form-group">
                    <label class="form-label">Description</label>
                    <textarea name="proj-desc[]" class="form-control" rows="2" placeholder="What did you build?"></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Project URL</label>
                    <input type="url" name="proj-link[]" class="form-control" placeholder="https://github.com/...">
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
        this.saveData();
    },

    addEducation() {
        const container = document.getElementById('education-list');
        const id = Date.now();
        const html = `
            <div class="dynamic-item" id="edu-${id}">
                <span class="remove-btn" onclick="Builder.removeItem('edu-${id}')">✕</span>
                <div class="form-group">
                    <label class="form-label">Institution</label>
                    <input type="text" name="edu-school[]" class="form-control" placeholder="e.g. Stanford University">
                </div>
                <div class="form-group">
                    <label class="form-label">Degree</label>
                    <input type="text" name="edu-degree[]" class="form-control" placeholder="e.g. MS in Design">
                </div>
                <div class="form-group">
                    <label class="form-label">Year</label>
                    <input type="text" name="edu-year[]" class="form-control" placeholder="e.g. 2018 — 2020">
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
        this.saveData();
    },

    removeItem(id) {
        const el = document.getElementById(id);
        if (el) {
            el.style.opacity = '0';
            el.style.transform = 'scale(0.95)';
            el.style.transition = '0.2s ease';
            setTimeout(() => {
                el.remove();
                this.saveData();
                this.updatePreview();
            }, 200);
        }
    },

    getData() {
        if (!this.form) return Storage.load() || { projects: [], experience: [], education: [], skills: [] };
        const formData = new FormData(this.form);
        const data = {
            fullName: formData.get('fullName') || 'Your Name',
            title: formData.get('title') || 'Your Professional Title',
            email: formData.get('email') || 'hello@yourdomain.com',
            phone: formData.get('phone') || '',
            github: formData.get('github') || '',
            linkedin: formData.get('linkedin') || '',
            profileImg: formData.get('profileImg'),

            bio: formData.get('bio') || 'Tell the world about your expertise and passion...',
            skills: formData.get('skills') ? formData.get('skills').split(',').map(s => s.trim()).filter(s => s) : [],
            theme: formData.get('theme') || 'modern',
            primaryColor: formData.get('primaryColor') || '#4F46E5',
            experience: [],
            projects: [],
            education: []
        };

        const companies = formData.getAll('exp-company[]');
        const roles = formData.getAll('exp-role[]');
        const durations = formData.getAll('exp-duration[]');
        companies.forEach((c, i) => {
            if (c) data.experience.push({ company: c, role: roles[i], duration: durations[i] });
        });

        const projNames = formData.getAll('proj-name[]');
        const projDescs = formData.getAll('proj-desc[]');
        const projLinks = formData.getAll('proj-link[]');
        projNames.forEach((n, i) => {
            if (n) data.projects.push({ name: n, desc: projDescs[i], link: projLinks[i] });
        });

        const eduSchools = formData.getAll('edu-school[]');
        const eduDegrees = formData.getAll('edu-degree[]');
        const eduYears = formData.getAll('edu-year[]');
        eduSchools.forEach((s, i) => {
            if (s) data.education.push({ school: s, degree: eduDegrees[i], year: eduYears[i] });
        });

        return data;
    },

    saveData() {
        Storage.save(this.getData());
    },

    loadSavedData() {
        const data = Storage.load();
        if (!data) return;

        for (let key in data) {
            const input = this.form.querySelector(`[name="${key}"]`);
            if (input && !Array.isArray(data[key])) {
                input.value = data[key];
            }
        }

        if (data.skills) {
            const skillsInput = this.form.querySelector('[name="skills"]');
            if (skillsInput) skillsInput.value = data.skills.join(', ');
        }

        if (data.experience) {
            data.experience.forEach(exp => {
                this.addExperience();
                const items = document.querySelectorAll('#experience-list .dynamic-item');
                const last = items[items.length - 1];
                last.querySelector('[name="exp-company[]"]').value = exp.company;
                last.querySelector('[name="exp-role[]"]').value = exp.role;
                last.querySelector('[name="exp-duration[]"]').value = exp.duration;
            });
        }

        if (data.projects) {
            data.projects.forEach(proj => {
                this.addProject();
                const items = document.querySelectorAll('#projects-list .dynamic-item');
                const last = items[items.length - 1];
                last.querySelector('[name="proj-name[]"]').value = proj.name;
                last.querySelector('[name="proj-desc[]"]').value = proj.desc;
                last.querySelector('[name="proj-link[]"]').value = proj.link;
            });
        }

        if (data.education) {
            data.education.forEach(edu => {
                this.addEducation();
                const items = document.querySelectorAll('#education-list .dynamic-item');
                const last = items[items.length - 1];
                last.querySelector('[name="edu-school[]"]').value = edu.school;
                last.querySelector('[name="edu-degree[]"]').value = edu.degree;
                last.querySelector('[name="edu-year[]"]').value = edu.year;
            });
        }
    },

    setDevice(device) {
        const windowEl = document.getElementById('preview-window');
        windowEl.className = 'preview-window ' + device;
    },

    updatePreview() {
        const data = this.getData();
        const iframe = document.getElementById('preview-iframe');
        const html = Generator.getTemplateHTML(data.theme, data);
        const blob = new Blob([html], { type: 'text/html' });
        iframe.src = URL.createObjectURL(blob);
    }
};

document.addEventListener('DOMContentLoaded', () => Builder.init());
