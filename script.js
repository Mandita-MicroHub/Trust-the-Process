        const pillars = document.querySelectorAll('.pillar');
        const doingCount = document.getElementById('doing-count');
        const notDoingCount = document.getElementById('not-doing-count');
        const progressPercent = document.getElementById('progress-percent');
        const mainProgress = document.getElementById('main-progress');
        const mainProgressFill = document.getElementById('main-progress-fill');
        
        const state = {};
        
        function loadState() {
            pillars.forEach(pillar => {
                const key = pillar.dataset.pillar;
                const saved = localStorage.getItem(key);
                
                if (saved === 'active') {
                    pillar.classList.add('active');
                    state[key] = 'active';
                } else if (saved === 'inactive') {
                    pillar.classList.add('inactive');
                    state[key] = 'inactive';
                } else {
                    state[key] = 'neutral';
                }
            });
            updateStats();
        }

        function updateStats() {
            const activeCount = Object.values(state).filter(s => s === 'active').length;
            const inactiveCount = Object.values(state).filter(s => s === 'inactive').length;
            const percentage = (activeCount / pillars.length) * 100;
            
            doingCount.textContent = activeCount;
            notDoingCount.textContent = inactiveCount;
            progressPercent.textContent = Math.round(percentage) + '%';
            mainProgress.textContent = Math.round(percentage) + '%';
            mainProgressFill.style.width = percentage + '%';
        }

        pillars.forEach(pillar => {
            pillar.addEventListener('click', () => {
                const key = pillar.dataset.pillar;
                
                if (pillar.classList.contains('active')) {
                    pillar.classList.remove('active');
                    pillar.classList.add('inactive');
                    state[key] = 'inactive';
                    localStorage.setItem(key, 'inactive');
                } else if (pillar.classList.contains('inactive')) {
                    pillar.classList.remove('inactive');
                    state[key] = 'neutral';
                    localStorage.removeItem(key);
                } else {
                    pillar.classList.add('active');
                    state[key] = 'active';
                    localStorage.setItem(key, 'active');
                }
                
                updateStats();
            });
        });

        function resetAll() {
            if (confirm('Are you sure you want to reset all progress?')) {
                localStorage.clear();
                pillars.forEach(pillar => {
                    pillar.classList.remove('active', 'inactive');
                    const key = pillar.dataset.pillar;
                    state[key] = 'neutral';
                });
                updateStats();
            }
        }

        loadState();
    