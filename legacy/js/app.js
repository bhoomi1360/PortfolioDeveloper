const MEMBERS = {
  ashmeet: {
    id: '0241BCA085',
    name: 'Ashmeet',
    level: 'basic',
    bio: 'Full Stack Developer | Web Enthusiast | Problem Solver',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    projects: [
      { name: 'Project 1', description: 'Description 1' }
    ]
  },
  bhoomi: {
    id: '0241BCA099',
    name: 'Bhoomi',
    level: 'professional',
    bio: 'UI/UX Designer | Frontend Developer | Creative Coder',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    projects: [
      { name: 'Project 1', description: 'Description 1' }
    ]
  },
  jagmeet: {
    id: '0241BCA103',
    name: 'Jagmeet',
    level: 'creative',
    bio: 'Backend Developer | Database Expert | System Designer',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    projects: [
      { name: 'Project 1', description: 'Description 1' }
    ]
  }
};

function initializeStorage() {
  if (!localStorage.getItem('portfolioData')) {
    localStorage.setItem('portfolioData', JSON.stringify(MEMBERS));
  }
}

function getMembers() {
  const data = localStorage.getItem('portfolioData');
  return data ? JSON.parse(data) : MEMBERS;
}

function getMember(memberKey) {
  const members = getMembers();
  return members[memberKey];
}

function saveMember(memberKey, memberData) {
  const members = getMembers();
  members[memberKey] = memberData;
  localStorage.setItem('portfolioData', JSON.stringify(members));
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('dataUpdated', { detail: memberKey }));
  }
}

function saveAllMembers(members) {
  localStorage.setItem('portfolioData', JSON.stringify(members));
}

function getTemplateUrl(memberKey) {
  const member = getMember(memberKey);
  if (!member) return './templates/basic.html';
  const level = member.level.toLowerCase();
  if (level === 'professional') return './templates/professional.html';
  if (level === 'creative') return './templates/creative.html';
  return './templates/basic.html';
}

function redirectToTemplate(memberKey) {
  const templateUrl = getTemplateUrl(memberKey);
  localStorage.setItem('currentMember', memberKey);
  window.location.href = templateUrl;
}

function verifyLogin(username, password) {
  return username === 'admin' && password === '1234';
}

function isLoggedIn() {
  return sessionStorage.getItem('adminLoggedIn') === 'true';
}

function setLoggedIn(value) {
  if (value) {
    sessionStorage.setItem('adminLoggedIn', 'true');
  } else {
    sessionStorage.removeItem('adminLoggedIn');
  }
}

function logout() {
  setLoggedIn(false);
  window.location.href = './admin.html';
}

function setupScrollObserver() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('[data-animate]').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.6s ease';
    observer.observe(element);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initializeStorage();
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupScrollObserver);
  } else {
    setupScrollObserver();
  }
});