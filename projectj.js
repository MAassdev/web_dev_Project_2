const skillsData = [
    { title: "React State Management", author: "Mrigank", pts: 1200, cat: "Coding", icon: "💻", description: "Comprehensive guide covering useState, useContext, and Redux. Learn when to use each state management approach with practical examples.", resources: ["Documentation Notes", "Code Examples", "Practice Exercises"] },
    { title: "Valorant Map Callouts", author: "Rahul", pts: 850, cat: "Gaming", icon: "🎮", description: "Complete callout guide for all competitive maps including rotation strategies and positioning tips for ranked gameplay.", resources: ["Callout Reference Images", "Strategy Notes", "Map PDFs"] },
    { title: "Premiere Pro Workflow", author: "Ananya", pts: 920, cat: "Editing", icon: "🎬", description: "Professional video editing workflow guide covering proxy editing, keyboard shortcuts, and performance optimization techniques.", resources: ["Tutorial Videos", "Preset Collection", "Project Templates"] },
    { title: "Accounts Basics (B.Com)", author: "Sanya", pts: 740, cat: "B.Com", icon: "📊", description: "Fundamentals of journal entries and accounting principles explained with clear examples and practice problems.", resources: ["Study Notes", "Practice Problems", "Formula Reference"] },
    { title: "Tailwind Cheatsheet", author: "Vicky", pts: 1100, cat: "Design", icon: "🎨", description: "Quick reference guide for commonly used Tailwind CSS utility classes, organized by category for easy access.", resources: ["Cheatsheet PDF", "Component Examples", "Configuration Guide"] },
    { title: "Logo Design 101", author: "Ishita", pts: 680, cat: "Design", icon: "✏️", description: "Introduction to logo design principles including composition, typography, and color theory with practical examples.", resources: ["Design Guide", "Case Studies", "Templates"] },
    { title: "Python DS Notes", author: "Arjun", pts: 980, cat: "Coding", icon: "🐍", description: "Data structures in Python covering lists, dictionaries, and sets with implementation examples and interview preparation.", resources: ["Jupyter Notebooks", "Interview Questions", "Mini Projects"] },
    { title: "BGMI Settings Guide", author: "Kartik", pts: 720, cat: "Gaming", icon: "🔫", description: "Optimized sensitivity and graphics settings for mobile gaming, tested across various device specifications.", resources: ["Settings Screenshots", "Pro Player Comparison", "Training Guide"] },
    { title: "Figma for Beginners", author: "Neha", pts: 1050, cat: "Design", icon: "🎨", description: "Complete beginner's guide to Figma covering interface navigation, design tools, and collaboration features.", resources: ["Video Tutorials", "UI Kit", "Practice Files"] }
];

const leaderboardData = [
    { rank: 1, name: "Mrigank", skill: "Web Development", points: "4,182", prize: "Gold Certificate", avatar: "M" },
    { rank: 2, name: "Ananya R.", skill: "Video Editing", points: "3,847", prize: "Silver Certificate", avatar: "A" },
    { rank: 3, name: "Rahul S.", skill: "Gaming", points: "3,091", prize: "Bronze Certificate", avatar: "R" },
    { rank: 4, name: "Sanya M.", skill: "Commerce", points: "2,876", prize: "Merit Award", avatar: "S" },
    { rank: 5, name: "Vicky K.", skill: "UI/UX Design", points: "2,744", prize: "Merit Award", avatar: "V" }
];

let currentFilter = 'all';
let filteredSkills = [...skillsData];

function displaySkills(skills = skillsData) {
    const grid = document.getElementById('skillGrid');
    const noResults = document.getElementById('noResults');
    const resultCount = document.getElementById('resultCount');
    
    grid.innerHTML = '';
    
    if (skills.length === 0) {
        noResults.classList.remove('hidden');
        resultCount.textContent = '(0 results)';
        return;
    }
    
    noResults.classList.add('hidden');
    resultCount.textContent = `(${skills.length} results)`;
    
    skills.forEach((item, index) => {
        const originalIndex = skillsData.findIndex(s => s.title === item.title);
        const card = document.createElement('div');
        card.className = 'skill-card bg-slate-800/60 p-6 rounded-2xl border border-slate-700 group fade-in';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <div class="flex justify-between items-start mb-4">
                <div class="text-4xl">${item.icon}</div>
                <span class="text-indigo-400 font-bold text-xs uppercase tracking-tighter">${item.cat}</span>
            </div>
            <h4 class="text-xl font-bold group-hover:text-indigo-300 transition-colors">${item.title}</h4>
            <p class="text-slate-400 text-sm mt-1">Shared by ${item.author}</p>
            <p class="text-slate-500 text-xs mt-2 line-clamp-2">${item.description}</p>
            <div class="mt-6 flex items-center justify-between border-t border-slate-700 pt-4">
                <span class="text-slate-300 text-sm font-bold">⭐ ${item.pts}</span>
                <button onclick="openResourceModal(${originalIndex})" class="text-indigo-400 text-sm font-bold hover:underline">View Resource →</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterSkills() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const sortFilter = document.getElementById('sortFilter').value;
    
    let filtered = skillsData.filter(skill => {
        const matchesSearch = skill.title.toLowerCase().includes(searchInput) ||
                            skill.author.toLowerCase().includes(searchInput) ||
                            skill.cat.toLowerCase().includes(searchInput) ||
                            skill.description.toLowerCase().includes(searchInput);
        const matchesCategory = categoryFilter === 'all' || skill.cat === categoryFilter;
        return matchesSearch && matchesCategory;
    });
    
    
    if (sortFilter === 'points-high') {
        filtered.sort((a, b) => b.pts - a.pts);
    } else if (sortFilter === 'points-low') {
        filtered.sort((a, b) => a.pts - b.pts);
    } else if (sortFilter === 'name') {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    }
    
    filteredSkills = filtered;
    displaySkills(filtered);
}

function setCategory(category) {
    currentFilter = category;
    document.getElementById('categoryFilter').value = category;
    
    
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.classList.remove('active', 'bg-indigo-600');
        tab.classList.add('bg-slate-800');
    });
    
    event.target.classList.add('active', 'bg-indigo-600');
    event.target.classList.remove('bg-slate-800');
    
    filterSkills();
}

function displayLeaderboard() {
    const tbody = document.getElementById('leaderboardBody');
    const rankColors = ['text-yellow-400', 'text-slate-300', 'text-orange-400', 'text-slate-500', 'text-slate-500'];
    const bgColors = ['bg-yellow-500', 'bg-slate-400', 'bg-orange-500', 'bg-slate-500', 'bg-slate-600'];
    
    leaderboardData.forEach((row, index) => {
        const tr = document.createElement('tr');
        tr.className = 'border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors group';
        tr.innerHTML = `
            <td class="py-5 pl-4 font-black ${rankColors[index]} group-hover:scale-110 transition-transform">#0${row.rank}</td>
            <td class="font-bold">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 ${bgColors[index]} rounded-full flex items-center justify-center text-sm font-bold text-slate-900">${row.avatar}</div>
                    ${row.name}
                </div>
            </td>
            <td class="text-slate-400">${row.skill}</td>
            <td class="font-mono text-indigo-400 font-bold">${row.points}</td>
            <td class="text-right pr-4">
                <button onclick="claimCertificate('${row.name}', '${row.prize}')" class="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-4 py-1 rounded-full text-xs font-bold hover:bg-indigo-500 hover:text-white transition-all">
                    Claim ${row.prize}
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function claimCertificate(name, prize) {
    showNotification('Certificate Claimed!', `Downloading ${prize} for ${name}...`, 'success');
}

function openModal() {
    document.getElementById('modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('modal').classList.add('hidden');
    document.getElementById('contributionForm').reset();
}

function submitContribution(e) {
    e.preventDefault();
    
    const category = document.getElementById('contribCategory').value;
    const title = document.getElementById('contribTitle').value;
    const description = document.getElementById('contribDesc').value;
    const resourcesInput = document.getElementById('contribResources').value;
    const author = document.getElementById('contribAuthor').value;
    
   
    const resources = resourcesInput.split(',').map(r => r.trim()).filter(r => r);
    
    
    const icons = {
        'Coding': '💻',
        'Gaming': '🎮',
        'Editing': '🎬',
        'Design': '🎨',
        'B.Com': '📊'
    };
    
   
    const newSkill = {
        title: title,
        author: author,
        pts: 50,
        cat: category,
        icon: icons[category] || '📁',
        description: description,
        resources: resources
    };
    
  
    skillsData.unshift(newSkill);
    
   
    const userPointsEl = document.getElementById('userPoints');
    const currentPoints = parseInt(userPointsEl.textContent.replace(',', '')) || 0;
    const newPoints = currentPoints + 50;
    userPointsEl.textContent = newPoints.toLocaleString();
    
   
    const user = localStorage.getItem('skillnexus_user');
    if (user) {
        const userData = JSON.parse(user);
        userData.points = newPoints;
        localStorage.setItem('skillnexus_user', JSON.stringify(userData));
    }
    
    
    filterSkills();
    
    
    closeModal();
    showNotification('Contribution Added!', `"${title}" has been published. You earned 50 points!`, 'success');
}

function openResourceModal(index) {
    const skill = skillsData[index];
    const modal = document.getElementById('resourceModal');
    
    document.getElementById('resourceIcon').textContent = skill.icon;
    document.getElementById('resourceCategory').textContent = skill.cat;
    document.getElementById('resourceTitle').textContent = skill.title;
    document.getElementById('resourceAuthor').textContent = `Shared by ${skill.author}`;
    document.getElementById('resourcePoints').textContent = `⭐ ${skill.pts} Trust Points`;
    document.getElementById('resourceDescription').textContent = skill.description;
    
    const resourceList = document.getElementById('resourceList');
    resourceList.innerHTML = '';
    skill.resources.forEach((resource, i) => {
        const li = document.createElement('li');
        li.className = 'flex items-center gap-3 p-3 bg-slate-900 rounded-xl hover:bg-slate-700 transition-colors cursor-pointer';
        li.innerHTML = `
            <span class="text-indigo-400">📁</span>
            <span>${resource}</span>
            <span class="ml-auto text-indigo-400 text-sm hover:underline" onclick="showNotification('Downloading...', '${resource} will be ready soon!', 'info')">Download</span>
        `;
        resourceList.appendChild(li);
    });
    
    
    const buttonsContainer = modal.querySelector('.flex.gap-3.mt-4');
    buttonsContainer.innerHTML = `
        <button onclick="showNotification('Access Granted!', 'All resources are now available.', 'success')" class="flex-1 bg-indigo-600 py-3 rounded-xl font-bold hover:bg-indigo-500 transition-colors">
            Access All Resources
        </button>
        <button onclick="saveResource('${skill.title}')" class="px-4 py-3 bg-slate-700 rounded-xl font-bold hover:bg-slate-600 transition-colors" title="Save">
            🔖 Save
        </button>
    `;
    
    modal.classList.remove('hidden');
}

function closeResourceModal() {
    document.getElementById('resourceModal').classList.add('hidden');
}


function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}


function showNotification(title, message, type = 'success') {
    const notification = document.getElementById('notification');
    const icon = document.getElementById('notificationIcon');
    const titleEl = document.getElementById('notificationTitle');
    const messageEl = document.getElementById('notificationMessage');
    
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    icon.textContent = icons[type] || icons.success;
    titleEl.textContent = title;
    messageEl.textContent = message;
    
    notification.classList.remove('hidden', 'hide');
    

    setTimeout(() => {
        hideNotification();
    }, 4000);
}

function hideNotification() {
    const notification = document.getElementById('notification');
    notification.classList.add('hide');
    setTimeout(() => {
        notification.classList.add('hidden');
        notification.classList.remove('hide');
    }, 300);
}


function saveResource(title) {
    let saved = JSON.parse(localStorage.getItem('savedResources') || '[]');
    if (!saved.includes(title)) {
        saved.push(title);
        localStorage.setItem('savedResources', JSON.stringify(saved));
        showNotification('Saved!', `"${title}" added to your collection.`, 'success');
    } else {
        showNotification('Already Saved', 'This resource is already in your collection.', 'info');
    }
}


function checkLoginStatus() {
    const user = localStorage.getItem('skillnexus_user');
    if (user) {
        const userData = JSON.parse(user);
        if (userData.loggedIn && userData.points) {
            document.getElementById('userPoints').textContent = userData.points.toLocaleString();
        }
    }
}

window.onload = () => {
    displaySkills();
    displayLeaderboard();
    checkLoginStatus();
    
   
    document.getElementById('contributionForm').addEventListener('submit', submitContribution);
    
    
    if (!localStorage.getItem('visited')) {
        setTimeout(() => {
            showNotification('Welcome to SkillNexus', 'Start exploring resources shared by your peers.', 'info');
            localStorage.setItem('visited', 'true');
        }, 1000);
    }
};


document.addEventListener('keydown', (e) => {
    
    if (e.key === 'Escape') {
        closeModal();
        closeResourceModal();
        document.getElementById('mobileMenu').classList.add('hidden');
    }
    
    
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchInput').focus();
    }
});