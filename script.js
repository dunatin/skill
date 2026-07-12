// ==================== CORE STATE ====================
let state = {
  userRole: null,
  followedCompanies: ['Vercel'], // Starts following Vercel by default
  userXP: 320,
  userLevel: 2,
  userStreak: 4,
  selectedMentor: null,
  selectedTimeSlot: null,
  appliedJobs: {}, // jobId -> true/false
  
  userProfile: {
    name: "Alex Rivera",
    headline: "Computer Science Student | Budding Full-Stack Engineer",
    cgpa: 8.9,
    projects: "E-Commerce Platform with microservices, Custom compiler in Go, Collaborative editor in React",
    skills: ["React", "Node.js", "Python", "PostgreSQL", "Docker"]
  },

  companies: [
    { id: "google", name: "Google", industry: "Tech / Cloud", followers: 154300, about: "Organizing the world's information to make it universally accessible.", logo: "G" },
    { id: "stripe", name: "Stripe", industry: "Fintech", followers: 85200, about: "Financial infrastructure for the internet.", logo: "S" },
    { id: "vercel", name: "Vercel", industry: "Developer Experience", followers: 96800, about: "Vercel provides the developer tools and cloud infrastructure to build, scale, and secure a faster web.", logo: "V" },
    { id: "supabase", name: "Supabase", industry: "Database SaaS", followers: 42100, about: "Supabase is an open source Firebase alternative.", logo: "⚡" }
  ],

  posts: [
    {
      id: 1,
      authorName: "Sarah Chen",
      authorHeadline: "Staff Engineer @ Vercel",
      authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100",
      content: "We just rolled out next-gen edge rendering updates! Highly recommend student developers checkout Next.js 15 for their portfolio layouts.",
      likes: 120,
      comments: 18,
      company: "vercel"
    },
    {
      id: 2,
      authorName: "Marcus Vance",
      authorHeadline: "Technical Recruiter @ Stripe",
      authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
      content: "Hiring for our Winter engineering cohort! The matching system highlights candidates with verified DSA master badges. Get your code runs finished!",
      likes: 85,
      comments: 6,
      company: "stripe"
    },
    {
      id: 3,
      authorName: "AI Copilot System",
      authorHeadline: "SkillSphere Digital Twin",
      authorAvatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100",
      content: "SYSTEM UPDATE: 8,432 students updated their portfolio connections today. Visualized GPS roadmaps are now synchronized with global hiring databases.",
      likes: 243,
      comments: 32,
      company: null
    }
  ],

  gpsRoadmaps: {
    frontend: [
      { label: "Core Foundation: HTML/CSS/Vanilla JavaScript", status: "completed" },
      { label: "Missing Skill: React Redux & WebGL", status: "active", desc: "Unlock by completing LMS React track or finishing WebGL challenges." },
      { label: "Required Project: Collaborative 3D Canvas Editor", status: "upcoming", desc: "Build a canvas showcase and link GitHub repository." },
      { label: "Required Certification: AWS Cloud Developer", status: "upcoming", desc: "Add valid credential ID in portfolio portal." },
      { label: "Target Role: Staff Frontend Architect", status: "target", desc: "Average starting salary: $140,000" }
    ],
    ai: [
      { label: "Core Foundation: Python, NumPy, Pandas", status: "completed" },
      { label: "Missing Skill: Vector Indexes & RAG pipelines", status: "active", desc: "Build a Pinecone semantic search integration." },
      { label: "Required Project: Multi-agent Coding Assistant", status: "upcoming", desc: "Deploy code execution server inside secure VM sandbox." },
      { label: "Required Certification: NVIDIA Deep Learning Fundamentals", status: "upcoming", desc: "Verify through online exam." },
      { label: "Target Role: AI Systems Engineer", status: "target", desc: "Average starting salary: $165,000" }
    ],
    fullstack: [
      { label: "Core Foundation: Node.js, SQL, Express", status: "completed" },
      { label: "Missing Skill: Docker Containers & Redis", status: "active", desc: "Configure microservices in gVisor runtimes." },
      { label: "Required Project: Real-time Peer Mentorship App", status: "upcoming", desc: "Configure WebRTC signaling sockets." },
      { label: "Required Certification: GCP Professional Architect", status: "upcoming", desc: "Pass AWS or GCP certified pathways." },
      { label: "Target Role: Senior Full-Stack Engineer", status: "target", desc: "Average starting salary: $130,000" }
    ]
  },

  dsaChallenges: [
    {
      id: "reverse-list",
      title: "Reverse Linked List (LeetCode 206)",
      difficulty: "EASY",
      desc: "Given the head of a singly linked list, reverse the list, and return its reversed head.",
      defaultCode: `function reverseList(head) {\n    let prev = null;\n    let curr = head;\n    while (curr !== null) {\n        let nextTemp = curr.next;\n        curr.next = prev;\n        prev = curr;\n        curr = nextTemp;\n    }\n    return prev;\n}`
    },
    {
      id: "two-sum",
      title: "Two Sum (LeetCode 1)",
      difficulty: "EASY",
      desc: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
      defaultCode: `function twoSum(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        let complement = target - nums[i];\n        if (map.has(complement)) {\n            return [map.get(complement), i];\n        }\n        map.set(nums[i], i);\n    }\n    return [];\n}`
    }
  ],

  courses: [
    { id: 1, title: "React Development Fundamentals", progress: 80, level: "Intermediate" },
    { id: 2, title: "Data Structures & Algorithms", progress: 45, level: "Beginner" },
    { id: 3, title: "Microservices with Node & Docker", progress: 10, level: "Advanced" }
  ],

  jobs: [
    { id: 1, title: "Junior React Engineer", company: "Vercel", location: "Remote", type: "Internship", salary: "$45/hr", match: 94 },
    { id: 2, title: "Full Stack Engineer", company: "Stripe", location: "San Francisco, CA", type: "Full-Time", salary: "$120k - $140k", match: 82 },
    { id: 3, title: "Infrastructure Developer Intern", company: "Supabase", location: "Remote", type: "Internship", salary: "$35/hr", match: 71 },
    { id: 4, title: "Backend Engineer", company: "Google", location: "Mountain View, CA", type: "Full-Time", salary: "$160k - $185k", match: 65 }
  ],

  mentors: [
    { id: 1, name: "Dr. Aris Thorne", expertise: "AI & Distributed Systems", rating: 4.9, slots: 4, avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100" },
    { id: 2, name: "Elena Rostova", expertise: "UI/UX & Design Systems", rating: 5.0, slots: 2, avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100" },
    { id: 3, name: "David Kross", expertise: "DevOps & GCP Architecting", rating: 4.8, slots: 6, avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=100" }
  ],

  candidates: [
    { name: "Alex Rivera", cgpa: 8.9, badges: ["DSA Master", "React Expert"], skills: "React, Node.js, Python, PostgreSQL, Docker", match: 96, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" },
    { name: "Sam Wilson", cgpa: 7.8, badges: ["React Expert"], skills: "React, CSS, HTML, Webflow", match: 78, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" },
    { name: "Mia Takahashi", cgpa: 9.6, badges: ["DSA Master"], skills: "C++, Python, Go, Kubernetes", match: 91, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100" }
  ]
};

// ==================== APP INITIALIZATION ====================
window.addEventListener('DOMContentLoaded', () => {
  renderFeed();
  renderFollowWidget();
  updateGPSRoadmap();
  renderCourses();
  renderJobs();
  renderMentors();
  updateResumeScore();
  renderCandidates();
  renderLeaderboard();
});

// ==================== ROUTING & VIEW NAVIGATION ====================
function enterApp(role) {
  state.userRole = role;
  
  // Hide Landing page, show App Dashboard
  document.getElementById('landing-gate').style.display = 'none';
  document.getElementById('app-container').style.display = 'flex';
  
  // Conditionally configure view access
  const recruiterTab = document.getElementById('nav-recruiter');
  if (role === 'RECRUITER') {
    recruiterTab.style.display = 'flex';
    changeView('recruiter');
  } else if (role === 'MENTOR') {
    recruiterTab.style.display = 'none';
    changeView('mentors');
  } else {
    recruiterTab.style.display = 'none';
    changeView('home');
  }
  
  addNotification("System", `Successfully logged in as a ${role}.`);
}

function exitToGate() {
  state.userRole = null;
  document.getElementById('app-container').style.display = 'none';
  document.getElementById('landing-gate').style.display = 'flex';
}

function changeView(viewId) {
  // Hide all view panels
  const views = document.querySelectorAll('.app-view');
  views.forEach(v => v.classList.remove('active'));
  
  // Show target view
  const targetView = document.getElementById(`view-${viewId}`);
  if (targetView) targetView.classList.add('active');
  
  // Update sidebar active states
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(n => n.classList.remove('active'));
  
  const targetNavItem = document.getElementById(`nav-${viewId}`);
  if (targetNavItem) targetNavItem.classList.add('active');
}

// ==================== SOCIAL COMPANY FEED ====================
function renderFeed() {
  const container = document.getElementById('feed-posts-container');
  container.innerHTML = '';
  
  // Filter posts. Students only see company posts of firms they follow (or public twin updates)
  const visiblePosts = state.posts.filter(post => {
    if (!post.company) return true; // public
    return state.followedCompanies.includes(post.company.toLowerCase()) || state.followedCompanies.includes(post.company);
  });
  
  if (visiblePosts.length === 0) {
    container.innerHTML = `
      <div class="glass-panel" style="padding: 30px; text-align: center; color: hsl(var(--text-muted));">
        <h3>Your Feed is Empty</h3>
        <p style="font-size:0.85rem; margin-top:5px;">Follow companies on the right panel to customize your feed with update posts!</p>
      </div>
    `;
    return;
  }
  
  visiblePosts.forEach(post => {
    const isCompany = post.company ? true : false;
    const postHTML = `
      <div class="glass-panel post-card">
        <div class="post-header">
          <div class="author-info">
            <img src="${post.authorAvatar}" alt="Avatar" class="user-avatar" style="width: 44px; height: 44px;">
            <div class="author-details">
              <h4>${post.authorName}</h4>
              <p>${post.authorHeadline}</p>
            </div>
          </div>
          ${isCompany ? `<span class="badge badge-blue">${post.company.toUpperCase()}</span>` : `<span class="badge badge-violet">GPS Twin</span>`}
        </div>
        <div class="post-body">
          <p>${post.content}</p>
        </div>
        <div class="post-stats">
          <span>👍 ${post.likes} likes</span>
          <span>💬 ${post.comments} comments</span>
        </div>
        <div class="post-buttons">
          <button class="btn btn-ghost" onclick="likePost(${post.id}, this)">👍 Like</button>
          <button class="btn btn-ghost" onclick="alert('Comments are premium features. Upgrade your Digital Twin to enable.')">💬 Comment</button>
          <button class="btn btn-ghost" onclick="sharePost(${post.id})">🔗 Share</button>
        </div>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', postHTML);
  });
}

function likePost(id, element) {
  const post = state.posts.find(p => p.id === id);
  if (post) {
    post.likes++;
    element.innerHTML = `👍 Liked (${post.likes})`;
    element.style.color = 'hsl(var(--secondary))';
    addXP(5);
  }
}

function submitFeedPost() {
  const textarea = document.getElementById('feed-post-text');
  const text = textarea.value.trim();
  
  if (!text) {
    alert("Post contents cannot be blank.");
    return;
  }
  
  const newPost = {
    id: state.posts.length + 1,
    authorName: state.userProfile.name,
    authorHeadline: state.userProfile.headline,
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100",
    content: text,
    likes: 1,
    comments: 0,
    company: null
  };
  
  state.posts.unshift(newPost);
  textarea.value = '';
  renderFeed();
  addXP(15);
  addNotification("Community", "Post shared successfully to Student Feed!");
}

// ==================== COMPANY FOLLOW SYSTEM ====================
function renderFollowWidget() {
  const widgetContainer = document.getElementById('company-follow-widget-list');
  widgetContainer.innerHTML = '';
  
  state.companies.forEach(company => {
    const isFollowing = state.followedCompanies.includes(company.id);
    const row = `
      <div class="company-row">
        <div class="company-meta">
          <div class="company-logo-placeholder">${company.logo}</div>
          <div>
            <h4 style="font-size:0.9rem;">${company.name}</h4>
            <p style="font-size:0.75rem; color:hsl(var(--text-muted));">${company.industry}</p>
          </div>
        </div>
        <button class="btn ${isFollowing ? 'btn-secondary' : 'btn-primary'}" onclick="toggleFollowCompany('${company.id}')" style="padding: 4px 10px; font-size:0.75rem;">
          ${isFollowing ? 'Unfollow' : 'Follow'}
        </button>
      </div>
    `;
    widgetContainer.insertAdjacentHTML('beforeend', row);
  });
}

function toggleFollowCompany(companyId) {
  const index = state.followedCompanies.indexOf(companyId);
  const company = state.companies.find(c => c.id === companyId);
  
  if (index > -1) {
    state.followedCompanies.splice(index, 1);
    if (company) company.followers--;
    addNotification("Network", `Unfollowed ${company ? company.name : companyId}`);
  } else {
    state.followedCompanies.push(companyId);
    if (company) company.followers++;
    addXP(10);
    addNotification("Network", `Started following ${company ? company.name : companyId}`);
  }
  
  renderFollowWidget();
  renderFeed();
  renderJobs(); // updates company jobs detail
}

// ==================== CAREER GPS & ROADMAPS ====================
function updateGPSRoadmap() {
  const target = document.getElementById('gps-target-role').value;
  const nodesContainer = document.getElementById('gps-path-nodes');
  nodesContainer.innerHTML = '';
  
  const path = state.gpsRoadmaps[target];
  path.forEach((node, i) => {
    const nodeHTML = `
      <div class="gps-node ${node.status}">
        <div class="gps-dot"></div>
        <div class="gps-node-content">
          <h4>${node.label}</h4>
          ${node.desc ? `<p>${node.desc}</p>` : ''}
          ${node.status === 'active' ? `<span class="badge badge-violet" style="margin-top:5px; font-size:0.65rem;">Currently Tackling</span>` : ''}
          ${node.status === 'completed' ? `<span class="badge badge-emerald" style="margin-top:5px; font-size:0.65rem;">Verified</span>` : ''}
        </div>
      </div>
    `;
    nodesContainer.insertAdjacentHTML('beforeend', nodeHTML);
  });
}

// AI Career Twin simulated replies
function triggerQuickAISuggestion(promptText) {
  document.getElementById('ai-chat-input').value = promptText;
  sendAIChatMessage();
}

function sendAIChatMessage() {
  const input = document.getElementById('ai-chat-input');
  const text = input.value.trim();
  if (!text) return;
  
  const chatWindow = document.getElementById('ai-chat-window');
  
  // User bubble
  const userHTML = `<div class="chat-bubble user">${text}</div>`;
  chatWindow.insertAdjacentHTML('beforeend', userHTML);
  input.value = '';
  
  // Scroll to bottom
  chatWindow.scrollTop = chatWindow.scrollHeight;
  
  // AI Response Simulation
  setTimeout(() => {
    let reply = "";
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes("gap") || lowerText.includes("missing")) {
      const activeRole = document.getElementById('gps-target-role').value;
      if (activeRole === 'frontend') {
        reply = "🔍 **Skill Gap Analysis [Staff Frontend Architect]**:<br>You have finished basic JS and DOM layouts. However, you are missing **Redux toolkit, React Hook Forms, and WebGL context scripting**. I recommend completing LMS Course #1 and submitting a canvas project.";
      } else if (activeRole === 'ai') {
        reply = "🔍 **Skill Gap Analysis [AI Systems Engineer]**:<br>Your python CGPA checks out! But you lack **Vector database pipelines (Pinecone/pgvector)** and agent architecture structures. Try running tests inside our sandbox editor.";
      } else {
        reply = "🔍 **Skill Gap Analysis [Full Stack Engineer]**:<br>Missing requirements identified: **Docker virtualization configurations and Redis cluster queues**. Upgrade your profile parameters to see matching changes.";
      }
    } else if (lowerText.includes("project")) {
      reply = "💡 **Project Recommendations**:<br>1. **Secure Container sandbox**: Write a Node application running code inside Docker microVMs (Skills: Docker, Node.js).<br>2. **Real-time Document Editor**: Build a WebRTC text editor synchronized via Socket.io channels.";
    } else if (lowerText.includes("verify") || lowerText.includes("badge")) {
      reply = "🛡️ **Skill Verification Engine**:<br>Complete the LeetCode daily coding challenges inside the **DSA & LMS** tab. Passing the test cases automatically grants you the **DSA Master badge** visible to recruiters.";
    } else {
      reply = `Thank you for reaching out. Based on your profile (${state.userProfile.name}, CGPA ${state.userProfile.cgpa}), your Digital Twin suggests focusing on active career node items to unlock company placements.`;
    }
    
    const aiHTML = `<div class="chat-bubble ai">${reply}</div>`;
    chatWindow.insertAdjacentHTML('beforeend', aiHTML);
    chatWindow.scrollTop = chatWindow.scrollHeight;
    
    addXP(10);
  }, 1000);
}

// ==================== CODING SANDBOX & LMS ====================
function renderCourses() {
  const container = document.getElementById('course-cards-container');
  container.innerHTML = '';
  
  state.courses.forEach(course => {
    const card = `
      <div class="glass-panel course-card">
        <span class="badge badge-violet" style="align-self:flex-start; font-size:0.65rem;">${course.level}</span>
        <h4 style="font-size:0.95rem; margin-top:5px;">${course.title}</h4>
        <div class="progress-bar-container" style="margin-top:10px;">
          <div class="progress-fill" style="width: ${course.progress}%"></div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; color:hsl(var(--text-muted));">
          <span>${course.progress}% Completed</span>
          <button class="btn btn-ghost" onclick="startCourse(${course.id})" style="padding: 4px 8px; font-size:0.75rem;">Resume</button>
        </div>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', card);
  });
}

function startCourse(id) {
  const course = state.courses.find(c => c.id === id);
  if (course) {
    if (course.progress < 100) {
      course.progress = Math.min(100, course.progress + 10);
      renderCourses();
      addXP(20);
      addNotification("LMS", `Progress updated for ${course.title}!`);
    } else {
      alert("You have already completed this course and earned your learning certificate!");
    }
  }
}

function runSandboxCode() {
  const code = document.getElementById('code-sandbox-editor').value;
  const terminal = document.getElementById('terminal-output');
  terminal.className = "terminal-panel";
  terminal.innerHTML = "> Compiling source variables...\n";
  
  setTimeout(() => {
    // Basic verification of code inputs
    if (code.includes("function") && (code.includes("return") || code.includes("while") || code.includes("for"))) {
      terminal.classList.add('success');
      terminal.innerHTML = `> Compile OK.\n> Testing parameters [head: [1,2,3,4,5]]\n> Output: [5,4,3,2,1]\n> SUCCESS: 4/4 Test cases passed! +50 XP.`;
      addXP(50);
      addNotification("LeetCode", "Coding challenge verified! DSA Master badge earned.");
      
      // Update local profile badge
      if (!state.userProfile.skills.includes("DSA Master")) {
        state.userProfile.skills.push("DSA Master");
        updateResumeScore();
      }
    } else {
      terminal.classList.add('error');
      terminal.innerHTML = `> COMPILE ERROR: Missing loop logic or return statement.\n> Failed tests: 0/4 passed.`;
    }
  }, 1200);
}

function requestAICodeReview() {
  const terminal = document.getElementById('terminal-output');
  terminal.className = "terminal-panel";
  terminal.innerHTML = "> Initiating AI Code Review parser...\n";
  
  setTimeout(() => {
    terminal.innerHTML = `🤖 **AI Code Review Output**:\n- **Complexity**: O(N) time complexity is optimal for this list node traversal.\n- **Readability**: Excellent pointer names (prev, curr).\n- **Suggestion**: Add a null head validation branch to secure code execution.`;
  }, 1000);
}

function resetSandboxCode() {
  document.getElementById('code-sandbox-editor').value = state.dsaChallenges[0].defaultCode;
  document.getElementById('terminal-output').innerHTML = "> Editor reset to base templates.";
}

// ==================== JOBS & COMPANY PORTAL ====================
function renderJobs() {
  const container = document.getElementById('jobs-cards-container');
  container.innerHTML = '';
  
  state.jobs.forEach(job => {
    const isApplied = state.appliedJobs[job.id];
    const isFollowingCompany = state.followedCompanies.includes(job.company.toLowerCase());
    
    const card = `
      <div class="glass-panel job-card">
        <div class="job-card-header">
          <div>
            <h3 style="font-size:1.1rem; font-family:var(--font-display);">${job.title}</h3>
            <p style="font-size:0.85rem; color:hsl(var(--text-muted)); font-weight:500;">
              ${job.company} • ${job.location}
            </p>
          </div>
          <div class="match-score-badge">
            🎯 ${job.match}% ATS Match
          </div>
        </div>
        
        <div class="job-card-meta">
          <span class="badge badge-violet" style="font-size:0.65rem;">${job.type}</span>
          <span class="badge badge-emerald" style="font-size:0.65rem;">${job.salary}</span>
          ${isFollowingCompany ? `<span class="badge badge-blue" style="font-size:0.65rem;">Followed Firm</span>` : ''}
        </div>
        
        <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:10px;">
          <button class="btn btn-secondary" onclick="toggleFollowCompany('${job.company.toLowerCase()}')" style="padding: 6px 12px; font-size:0.8rem;">
            ${isFollowingCompany ? 'Unfollow Company' : 'Follow Company'}
          </button>
          <button class="btn btn-primary" onclick="applyToJob(${job.id})" style="padding: 6px 16px; font-size:0.8rem;" ${isApplied ? 'disabled' : ''}>
            ${isApplied ? 'Applied ✓' : 'One-Click Apply'}
          </button>
        </div>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', card);
  });
  
  renderCompaniesDirectory();
}

function applyToJob(id) {
  state.appliedJobs[id] = true;
  addXP(30);
  addNotification("Careers", "Job application submitted securely!");
  renderJobs();
  renderCandidates(); // Updates matching criteria on recruiter console
}

function renderCompaniesDirectory() {
  const container = document.getElementById('companies-directory-container');
  container.innerHTML = '';
  
  state.companies.forEach(company => {
    const isFollowing = state.followedCompanies.includes(company.id);
    const card = `
      <div class="glass-panel" style="padding:20px; display:flex; justify-content:space-between; align-items:center;">
        <div>
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:5px;">
            <div class="company-logo-placeholder">${company.logo}</div>
            <h4 style="font-size:1.05rem;">${company.name}</h4>
          </div>
          <p style="font-size:0.8rem; color:hsl(var(--text-muted));">${company.about}</p>
          <p style="font-size:0.75rem; color:hsl(var(--text-secondary)); margin-top:6px;">📈 ${company.followers.toLocaleString()} connections</p>
        </div>
        <button class="btn ${isFollowing ? 'btn-secondary' : 'btn-primary'}" onclick="toggleFollowCompany('${company.id}')" style="padding: 6px 12px; font-size:0.8rem;">
          ${isFollowing ? 'Following' : 'Follow'}
        </button>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', card);
  });
}

// ==================== MENTOR APPOINTMENT SYSTEM ====================
function renderMentors() {
  const container = document.getElementById('mentors-grid-container');
  container.innerHTML = '';
  
  state.mentors.forEach(mentor => {
    const card = `
      <div class="glass-panel mentor-card">
        <img src="${mentor.avatar}" alt="Mentor" class="mentor-avatar">
        <h3 style="font-size:1.15rem; font-family:var(--font-display);">${mentor.name}</h3>
        <p style="font-size:0.8rem; color:hsl(var(--text-muted)); font-weight:600;">${mentor.expertise}</p>
        <div style="color:#f59e0b; font-size:0.9rem;">⭐ ${mentor.rating} Ratings</div>
        <div style="font-size:0.75rem; color:hsl(var(--text-muted));">${mentor.slots} slots available this week</div>
        <button class="btn btn-primary" onclick="openBookingModal(${mentor.id})" style="width:100%; font-size:0.85rem; margin-top:10px;">
          Book Video Slot
        </button>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', card);
  });
}

function openBookingModal(mentorId) {
  const mentor = state.mentors.find(m => m.id === mentorId);
  if (mentor) {
    state.selectedMentor = mentor;
    document.getElementById('booking-modal-title').innerText = `Book Session with ${mentor.name}`;
    document.getElementById('booking-modal-panel').classList.add('active');
  }
}

function selectTimeSlot(element) {
  const slots = document.querySelectorAll('.time-slot');
  slots.forEach(s => s.classList.remove('selected'));
  
  element.classList.add('selected');
  state.selectedTimeSlot = element.innerText;
}

function closeBookingModal() {
  document.getElementById('booking-modal-panel').classList.remove('active');
  state.selectedMentor = null;
  state.selectedTimeSlot = null;
  
  // reset selected CSS classes
  const slots = document.querySelectorAll('.time-slot');
  slots.forEach(s => s.classList.remove('selected'));
}

function confirmSessionBooking() {
  if (!state.selectedTimeSlot) {
    alert("Please select a time slot first.");
    return;
  }
  
  addXP(25);
  addNotification("Calendar", `Session confirmed with ${state.selectedMentor.name} for tomorrow at ${state.selectedTimeSlot}. Live WebRTC room link sent!`);
  
  // Decrement slot count
  state.selectedMentor.slots--;
  renderMentors();
  closeBookingModal();
}

// ==================== ATS RESUME SCORE BUILDER ====================
function updateResumeScore() {
  const skillsInput = document.getElementById('resume-input-skills').value;
  const projectsInput = document.getElementById('resume-input-projects').value;
  const name = document.getElementById('resume-input-name').value;
  const cgpa = parseFloat(document.getElementById('resume-input-cgpa').value) || 0;
  
  let score = 30; // base score
  
  // Skill count calculations
  const skills = skillsInput.split(',').map(s => s.trim()).filter(Boolean);
  score += Math.min(skills.length * 5, 30);
  
  // CGPA calculations
  score += Math.min(Math.floor(cgpa * 3.5), 30);
  
  // Project descriptions calculations
  if (projectsInput.length > 30) score += 10;
  
  const finalScore = Math.min(score, 100);
  
  // UI scoring elements updates
  const circle = document.getElementById('resume-ats-score-circle');
  if (circle) {
    circle.innerText = `${finalScore}%`;
    if (finalScore >= 85) {
      circle.style.borderColor = 'hsl(var(--success))';
      circle.style.color = 'hsl(var(--success))';
    } else {
      circle.style.borderColor = 'hsl(var(--primary))';
      circle.style.color = 'hsl(var(--primary))';
    }
  }
  
  // Update state values
  state.userProfile.name = name;
  state.userProfile.cgpa = cgpa;
  state.userProfile.skills = skills;
  
  // Update recommended keyword widgets
  const recsContainer = document.getElementById('ats-recommendations-list');
  recsContainer.innerHTML = '';
  
  const targetRole = document.getElementById('gps-target-role').value;
  let missingKeywords = [];
  if (targetRole === 'frontend') {
    missingKeywords = ['WebGL', 'Next.js 15', 'TailwindCSS', 'TypeScript'];
  } else if (targetRole === 'ai') {
    missingKeywords = ['pgvector', 'Pinecone', 'RAG pipelines', 'OpenAI SDK'];
  } else {
    missingKeywords = ['Redis Cache', 'Docker containerization', 'PostgreSQL indexing'];
  }
  
  missingKeywords.forEach(kw => {
    recsContainer.insertAdjacentHTML('beforeend', `<li>Add keyword: "<strong>${kw}</strong>" (+5% score increase)</li>`);
  });
}

// ==================== RECRUITER TALENT PIPELINE ====================
function renderCandidates() {
  const container = document.getElementById('recruiter-candidates-container');
  container.innerHTML = '';
  
  state.candidates.forEach(cand => {
    const card = `
      <div class="glass-panel" style="padding:20px; display:flex; align-items:center; justify-content:space-between;">
        <div style="display:flex; align-items:center; gap:15px;">
          <img src="${cand.avatar}" alt="Candidate" class="user-avatar" style="width:50px; height:50px; border-color:hsl(var(--secondary));">
          <div>
            <h3 style="font-size:1.1rem; font-family:var(--font-display);">${cand.name}</h3>
            <p style="font-size:0.8rem; color:hsl(var(--text-muted)); font-weight:600;">CGPA: ${cand.cgpa} • Skills: ${cand.skills}</p>
            <div style="display:flex; gap:6px; margin-top:8px;">
              ${cand.badges.map(b => `<span class="badge badge-emerald" style="font-size:0.6rem;">${b}</span>`).join('')}
            </div>
          </div>
        </div>
        
        <div style="text-align:right;">
          <div style="font-size:1.5rem; font-weight:800; font-family:var(--font-display);" class="gradient-text">${cand.match}% Match</div>
          <button class="btn btn-primary" onclick="alert('Contacting candidate secure link generated!')" style="padding: 6px 12px; font-size:0.75rem; margin-top:8px;">
            Schedule Interview
          </button>
        </div>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', card);
  });
}

function runRecruiterFilter() {
  const cgpaFilter = parseFloat(document.getElementById('recruiter-filter-cgpa').value);
  const badgeFilter = document.getElementById('recruiter-filter-badge').value;
  
  const container = document.getElementById('recruiter-candidates-container');
  container.innerHTML = '';
  
  const filtered = state.candidates.filter(cand => {
    if (cand.cgpa < cgpaFilter) return false;
    if (badgeFilter !== 'any') {
      const targetBadge = badgeFilter === 'dsa-master' ? 'DSA Master' : 'React Expert';
      if (!cand.badges.includes(targetBadge)) return false;
    }
    return true;
  });
  
  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="glass-panel" style="padding: 30px; text-align: center; color: hsl(var(--text-muted));">
        <h3>No Candidates Found</h3>
        <p style="font-size:0.85rem;">Try relaxing your search filter conditions.</p>
      </div>
    `;
    return;
  }
  
  filtered.forEach(cand => {
    const card = `
      <div class="glass-panel" style="padding:20px; display:flex; align-items:center; justify-content:space-between;">
        <div style="display:flex; align-items:center; gap:15px;">
          <img src="${cand.avatar}" alt="Candidate" class="user-avatar" style="width:50px; height:50px; border-color:hsl(var(--secondary));">
          <div>
            <h3 style="font-size:1.1rem; font-family:var(--font-display);">${cand.name}</h3>
            <p style="font-size:0.8rem; color:hsl(var(--text-muted)); font-weight:600;">CGPA: ${cand.cgpa} • Skills: ${cand.skills}</p>
            <div style="display:flex; gap:6px; margin-top:8px;">
              ${cand.badges.map(b => `<span class="badge badge-emerald" style="font-size:0.6rem;">${b}</span>`).join('')}
            </div>
          </div>
        </div>
        
        <div style="text-align:right;">
          <div style="font-size:1.5rem; font-weight:800; font-family:var(--font-display);" class="gradient-text">${cand.match}% Match</div>
          <button class="btn btn-primary" onclick="alert('Interview booking request sent!')" style="padding: 6px 12px; font-size:0.75rem; margin-top:8px;">
            Schedule Interview
          </button>
        </div>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', card);
  });
}

// ==================== SYSTEM NOTIFICATIONS & TOASTS ====================
function addNotification(type, message) {
  // Check if a Toast container already exists, if not create one
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.style.position = 'fixed';
    toastContainer.style.bottom = '20px';
    toastContainer.style.right = '20px';
    toastContainer.style.display = 'flex';
    toastContainer.style.flexDirection = 'column';
    toastContainer.style.gap = '10px';
    toastContainer.style.zIndex = '1000';
    document.body.appendChild(toastContainer);
  }
  
  const toast = document.createElement('div');
  toast.className = 'glass-panel';
  toast.style.padding = '12px 20px';
  toast.style.fontSize = '0.85rem';
  toast.style.borderLeft = '4px solid hsl(var(--secondary))';
  toast.style.animation = 'slide-up 0.2s ease-out';
  toast.style.minWidth = '280px';
  toast.innerHTML = `<strong>[${type}]</strong> ${message}`;
  
  toastContainer.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.5s ease-out';
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}

// ==================== GAMIFICATION XP & LEVEL ENGINE ====================
function addXP(amount) {
  state.userXP += amount;
  
  // Calculate Level threshold (Level 1: 0-300, Level 2: 300-500, Level 3: 500-1000, Level 4: 1000+)
  let newLevel = state.userLevel;
  let nextLevelXP = 500;
  
  if (state.userXP >= 1000) {
    newLevel = 4;
    nextLevelXP = 2000;
  } else if (state.userXP >= 500) {
    newLevel = 3;
    nextLevelXP = 1000;
  } else if (state.userXP >= 300) {
    newLevel = 2;
    nextLevelXP = 500;
  } else {
    newLevel = 1;
    nextLevelXP = 300;
  }
  
  if (newLevel > state.userLevel) {
    state.userLevel = newLevel;
    addNotification("Level Up!", `Congratulations! You reached Level ${newLevel}!`);
  }
  
  // Update XP indicators
  document.getElementById('level-display').innerText = `Level ${state.userLevel}`;
  document.getElementById('xp-text-detail').innerText = `(${state.userXP} / ${nextLevelXP} XP)`;
  renderLeaderboard();
}

function renderLeaderboard() {
  const container = document.getElementById('leaderboard-container');
  if (!container) return;
  container.innerHTML = '';
  
  const leaders = [
    { rank: 1, name: "Mia Takahashi", xp: 1450, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100" },
    { rank: 2, name: "Alex Rivera (You)", xp: state.userXP, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" },
    { rank: 3, name: "Sam Wilson", xp: 820, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" }
  ];
  
  // Sort by XP
  leaders.sort((a, b) => b.xp - a.xp);
  
  leaders.forEach((leader, idx) => {
    const row = `
      <div class="leaderboard-row">
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="leaderboard-rank">${idx + 1}</span>
          <img src="${leader.avatar}" class="user-avatar" style="width:24px; height:24px; border:1px solid hsl(var(--secondary));">
          <span style="font-size:0.85rem; font-weight:${leader.name.includes('(You)') ? '700' : '400'};">${leader.name}</span>
        </div>
        <span style="font-weight:700; font-size:0.8rem; color:hsl(var(--secondary));">${leader.xp} XP</span>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', row);
  });
}
