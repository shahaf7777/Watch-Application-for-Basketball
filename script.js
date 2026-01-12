class PlayerTimer {
    constructor(name, number, id) {
        this.name = name;
        this.number = number || '';
        this.id = id;
        this.startTime = null;
        this.elapsedTime = 0;
        this.isRunning = false;
        this.intervalId = null;
        this.isActive = false;
        this.fouls = 0;
        this.points = 0;
        this.rebounds = 0;
    }

    start() {
        if (!this.isRunning && this.isActive) {
            this.startTime = Date.now() - this.elapsedTime;
            this.isRunning = true;
            this.intervalId = setInterval(() => {
                this.updateDisplay();
            }, 100);
        }
    }

    stop() {
        if (this.isRunning) {
            this.elapsedTime = Date.now() - this.startTime;
            this.isRunning = false;
            if (this.intervalId) {
                clearInterval(this.intervalId);
                this.intervalId = null;
            }
        }
    }

    reset() {
        this.stop();
        this.elapsedTime = 0;
        this.startTime = null;
        this.updateDisplay();
    }

    getCurrentTime() {
        if (this.isRunning) {
            return Date.now() - this.startTime;
        }
        return this.elapsedTime;
    }

    formatTime(ms) {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const milliseconds = Math.floor((ms % 1000) / 100);
        
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${milliseconds}`;
    }

    updateDisplay() {
        const displayElement = document.getElementById(`timer-${this.id}`);
        if (displayElement) {
            displayElement.textContent = this.formatTime(this.getCurrentTime());
        }
        
        const cardElement = document.getElementById(`card-${this.id}`);
        if (cardElement) {
            if (this.isRunning) {
                cardElement.classList.add('running');
            } else {
                cardElement.classList.remove('running');
            }
        }
        
        // Update stats display
        this.updateStatsDisplay();
    }

    updateStatsDisplay() {
        const foulsElement = document.getElementById(`fouls-${this.id}`);
        const pointsElement = document.getElementById(`points-${this.id}`);
        const reboundsElement = document.getElementById(`rebounds-${this.id}`);
        
        if (foulsElement) {
            foulsElement.textContent = this.fouls;
            // Add warning class if close to 5 fouls
            const foulContainer = foulsElement.closest('.stat-item');
            if (foulContainer) {
                if (this.fouls >= 5) {
                    foulContainer.classList.add('foul-limit-reached');
                    foulContainer.classList.remove('foul-warning');
                } else if (this.fouls >= 4) {
                    foulContainer.classList.add('foul-warning');
                    foulContainer.classList.remove('foul-limit-reached');
                } else {
                    foulContainer.classList.remove('foul-warning', 'foul-limit-reached');
                }
                // Update plus button state
                const plusBtn = foulContainer.querySelector('.stat-btn-plus');
                if (plusBtn) {
                    plusBtn.disabled = this.fouls >= 5;
                }
            }
        }
        if (pointsElement) pointsElement.textContent = this.points;
        if (reboundsElement) reboundsElement.textContent = this.rebounds;
        
        // Update roster stats if player is not active
        if (!this.isActive) {
            const rosterItem = document.getElementById(`roster-${this.id}`);
            if (rosterItem) {
                const statsContainer = rosterItem.querySelector('.roster-stats-small');
                if (statsContainer) {
                    const foulClass = this.fouls >= 5 ? 'foul-limit-text' : (this.fouls >= 4 ? 'foul-warning-text' : '');
                    statsContainer.innerHTML = `
                        <span class="roster-stat">PTS: ${this.points}</span>
                        <span class="roster-stat">REB: ${this.rebounds}</span>
                        <span class="roster-stat ${foulClass}">FLS: ${this.fouls}</span>
                    `;
                }
            }
        }
    }

    addFoul() {
        if (this.fouls < 5) {
            this.fouls++;
            this.updateStatsDisplay();
            return true;
        }
        return false;
    }

    removeFoul() {
        if (this.fouls > 0) {
            this.fouls--;
            this.updateStatsDisplay();
        }
    }

    addPoint() {
        this.points++;
        this.updateStatsDisplay();
    }

    removePoint() {
        if (this.points > 0) {
            this.points--;
            this.updateStatsDisplay();
        }
    }

    addRebound() {
        this.rebounds++;
        this.updateStatsDisplay();
    }

    removeRebound() {
        if (this.rebounds > 0) {
            this.rebounds--;
            this.updateStatsDisplay();
        }
    }
}

class BasketballTimeTracker {
    constructor() {
        this.players = [];
        this.nextId = 1;
        this.maxActivePlayers = 5;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadFromStorage();
        this.updateActiveCount();
    }

    setupEventListeners() {
        document.getElementById('addPlayerBtn').addEventListener('click', () => {
            this.openModal();
        });

        document.getElementById('startAllBtn').addEventListener('click', () => {
            this.startAll();
        });

        document.getElementById('stopAllBtn').addEventListener('click', () => {
            this.stopAll();
        });

        document.getElementById('resetAllBtn').addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all timers?')) {
                this.resetAll();
            }
        });

        document.getElementById('generateReportBtn').addEventListener('click', () => {
            this.generateReport();
        });

        document.getElementById('confirmAddBtn').addEventListener('click', () => {
            this.addPlayer();
        });

        document.getElementById('cancelAddBtn').addEventListener('click', () => {
            this.closeModal();
        });

        document.querySelector('.close').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('closeReportBtn').addEventListener('click', () => {
            this.closeReportModal();
        });

        document.querySelector('.report-close').addEventListener('click', () => {
            this.closeReportModal();
        });

        document.getElementById('downloadReportBtn').addEventListener('click', () => {
            this.downloadReport();
        });

        document.getElementById('downloadPdfBtn').addEventListener('click', () => {
            this.downloadPdf();
        });

        document.getElementById('playerNameInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addPlayer();
            }
        });

        document.getElementById('playerNumberInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                document.getElementById('playerNameInput').focus();
            }
        });

        window.addEventListener('click', (e) => {
            const modal = document.getElementById('modal');
            if (e.target === modal) {
                this.closeModal();
            }
            const reportModal = document.getElementById('reportModal');
            if (e.target === reportModal) {
                this.closeReportModal();
            }
        });
    }

    openModal() {
        document.getElementById('modal').style.display = 'block';
        document.getElementById('playerNumberInput').value = '';
        document.getElementById('playerNameInput').value = '';
        document.getElementById('playerNumberInput').focus();
    }

    closeModal() {
        document.getElementById('modal').style.display = 'none';
    }

    addPlayer() {
        const numberInput = document.getElementById('playerNumberInput');
        const nameInput = document.getElementById('playerNameInput');
        const number = numberInput.value.trim();
        const name = nameInput.value.trim();

        if (!name) {
            alert('Please enter a player name!');
            return;
        }

        const player = new PlayerTimer(name, number, this.nextId++);
        this.players.push(player);
        this.renderRosterPlayer(player);
        this.saveToStorage();
        this.closeModal();
    }

    togglePlayerActive(id) {
        const player = this.players.find(p => p.id === id);
        if (!player) return;

        if (player.isActive) {
            // Deactivate player
            player.stop();
            player.isActive = false;
            this.removeActivePlayerCard(id);
            this.renderRosterPlayer(player);
        } else {
            // Activate player (if under limit)
            const activeCount = this.players.filter(p => p.isActive).length;
            if (activeCount >= this.maxActivePlayers) {
                alert(`Maximum ${this.maxActivePlayers} active players allowed! Please deactivate a player first.`);
                return;
            }
            player.isActive = true;
            this.removeRosterPlayer(id);
            this.renderActivePlayer(player);
        }
        
        this.updateActiveCount();
        this.saveToStorage();
    }

    removePlayer(id) {
        const player = this.players.find(p => p.id === id);
        if (player) {
            player.stop();
            this.players = this.players.filter(p => p.id !== id);
            this.removeRosterPlayer(id);
            this.removeActivePlayerCard(id);
            this.updateActiveCount();
            this.saveToStorage();
        }
    }

    removeRosterPlayer(id) {
        const rosterItem = document.getElementById(`roster-${id}`);
        if (rosterItem) {
            rosterItem.remove();
        }
    }

    removeActivePlayerCard(id) {
        const card = document.getElementById(`card-${id}`);
        if (card) {
            card.remove();
        }
    }

    renderRosterPlayer(player) {
        // Only render if not active
        if (player.isActive) return;

        const container = document.getElementById('rosterContainer');
        const existing = document.getElementById(`roster-${player.id}`);
        if (existing) {
            existing.remove();
        }
        
        const rosterItem = document.createElement('div');
        rosterItem.className = 'roster-item';
        rosterItem.id = `roster-${player.id}`;
        rosterItem.onclick = () => this.togglePlayerActive(player.id);

        const numberDisplay = player.number ? `#${player.number} ` : '';
        rosterItem.innerHTML = `
            <div class="roster-info">
                <span class="roster-number">${numberDisplay}</span>
                <span class="roster-name">${this.escapeHtml(player.name)}</span>
            </div>
            <div class="roster-stats-small">
                <span class="roster-stat">PTS: ${player.points}</span>
                <span class="roster-stat">REB: ${player.rebounds}</span>
                <span class="roster-stat">FLS: ${player.fouls}</span>
            </div>
            <span class="roster-time">${this.formatTime(player.elapsedTime)}</span>
            <button class="btn remove-btn-small" onclick="event.stopPropagation(); tracker.removePlayer(${player.id})">×</button>
        `;

        container.appendChild(rosterItem);
    }

    renderActivePlayer(player) {
        // Only render if active
        if (!player.isActive) return;

        const container = document.getElementById('activePlayersContainer');
        const existing = document.getElementById(`card-${player.id}`);
        if (existing) {
            existing.remove();
        }
        
        const card = document.createElement('div');
        card.className = 'player-card';
        card.id = `card-${player.id}`;
        card.onclick = () => this.togglePlayerActive(player.id);

        const numberDisplay = player.number ? `#${player.number}` : '';
        card.innerHTML = `
            <div class="player-number">${numberDisplay}</div>
            <div class="player-name">${this.escapeHtml(player.name)}</div>
            <div class="timer-display" id="timer-${player.id}">${this.formatTime(player.getCurrentTime())}</div>
            <div class="player-stats">
                <div class="stat-item ${player.fouls >= 5 ? 'foul-limit-reached' : (player.fouls >= 4 ? 'foul-warning' : '')}">
                    <div class="stat-label">Fouls</div>
                    <div class="stat-controls">
                        <button class="stat-btn-minus" onclick="event.stopPropagation(); tracker.removeFoul(${player.id})" title="Remove Foul">−</button>
                        <span class="stat-value" id="fouls-${player.id}">${player.fouls}</span>
                        <button class="stat-btn-plus" onclick="event.stopPropagation(); tracker.addFoul(${player.id})" title="Add Foul" ${player.fouls >= 5 ? 'disabled' : ''}>+</button>
                    </div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Points</div>
                    <div class="stat-controls">
                        <button class="stat-btn-minus" onclick="event.stopPropagation(); tracker.removePoint(${player.id})" title="Remove Point">−</button>
                        <span class="stat-value" id="points-${player.id}">${player.points}</span>
                        <button class="stat-btn-plus" onclick="event.stopPropagation(); tracker.addPoint(${player.id})" title="Add Point">+</button>
                    </div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Rebounds</div>
                    <div class="stat-controls">
                        <button class="stat-btn-minus" onclick="event.stopPropagation(); tracker.removeRebound(${player.id})" title="Remove Rebound">−</button>
                        <span class="stat-value" id="rebounds-${player.id}">${player.rebounds}</span>
                        <button class="stat-btn-plus" onclick="event.stopPropagation(); tracker.addRebound(${player.id})" title="Add Rebound">+</button>
                    </div>
                </div>
            </div>
            <div class="player-controls">
                <button class="btn btn-success" onclick="event.stopPropagation(); tracker.startPlayer(${player.id})" id="start-${player.id}">
                    Start
                </button>
                <button class="btn btn-danger" onclick="event.stopPropagation(); tracker.stopPlayer(${player.id})" id="stop-${player.id}">
                    Stop
                </button>
            </div>
            <button class="btn remove-btn" onclick="event.stopPropagation(); tracker.togglePlayerActive(${player.id})">Deactivate</button>
        `;

        container.appendChild(card);
        player.updateDisplay();
        this.updateButtonStates(player.id);
    }

    startPlayer(id) {
        const player = this.players.find(p => p.id === id);
        if (player && player.isActive) {
            player.start();
            this.updateButtonStates(id);
            this.saveToStorage();
        }
    }

    stopPlayer(id) {
        const player = this.players.find(p => p.id === id);
        if (player && player.isActive) {
            player.stop();
            this.updateButtonStates(id);
            this.saveToStorage();
        }
    }

    updateButtonStates(id) {
        const player = this.players.find(p => p.id === id);
        if (player && player.isActive) {
            const startBtn = document.getElementById(`start-${id}`);
            const stopBtn = document.getElementById(`stop-${id}`);
            
            if (startBtn && stopBtn) {
                if (player.isRunning) {
                    startBtn.disabled = true;
                    stopBtn.disabled = false;
                } else {
                    startBtn.disabled = false;
                    stopBtn.disabled = false;
                }
            }
        }
    }

    startAll() {
        const activePlayers = this.players.filter(p => p.isActive);
        activePlayers.forEach(player => {
            player.start();
            this.updateButtonStates(player.id);
        });
        this.saveToStorage();
    }

    stopAll() {
        const activePlayers = this.players.filter(p => p.isActive);
        activePlayers.forEach(player => {
            player.stop();
            this.updateButtonStates(player.id);
        });
        this.saveToStorage();
    }

    resetAll() {
        this.players.forEach(player => {
            player.reset();
            if (player.isActive) {
                this.updateButtonStates(player.id);
            }
        });
        this.saveToStorage();
    }

    addFoul(id) {
        const player = this.players.find(p => p.id === id);
        if (player) {
            const wasAdded = player.addFoul();
            if (wasAdded) {
                // Check if player reached 5 fouls and auto-deactivate
                if (player.fouls >= 5 && player.isActive) {
                    player.stop();
                    player.isActive = false;
                    this.removeActivePlayerCard(id);
                    this.renderRosterPlayer(player);
                    this.updateActiveCount();
                    alert(`${player.name} has reached 5 fouls and has been automatically deactivated!`);
                } else if (player.isActive) {
                    // Update the plus button state if still active
                    const plusBtn = document.querySelector(`#card-${id} .stat-item:first-child .stat-btn-plus`);
                    if (plusBtn) {
                        plusBtn.disabled = player.fouls >= 5;
                    }
                }
                this.saveToStorage();
            } else {
                alert(`${player.name} has already reached the maximum of 5 fouls!`);
            }
        }
    }

    removeFoul(id) {
        const player = this.players.find(p => p.id === id);
        if (player) {
            player.removeFoul();
            // Update the plus button state
            if (player.isActive) {
                const plusBtn = document.querySelector(`#card-${id} .stat-item:first-child .stat-btn-plus`);
                if (plusBtn) {
                    plusBtn.disabled = player.fouls >= 5;
                }
            }
            this.saveToStorage();
        }
    }

    addPoint(id) {
        const player = this.players.find(p => p.id === id);
        if (player) {
            player.addPoint();
            this.saveToStorage();
        }
    }

    removePoint(id) {
        const player = this.players.find(p => p.id === id);
        if (player) {
            player.removePoint();
            this.saveToStorage();
        }
    }

    addRebound(id) {
        const player = this.players.find(p => p.id === id);
        if (player) {
            player.addRebound();
            this.saveToStorage();
        }
    }

    removeRebound(id) {
        const player = this.players.find(p => p.id === id);
        if (player) {
            player.removeRebound();
            this.saveToStorage();
        }
    }

    updateActiveCount() {
        const activeCount = this.players.filter(p => p.isActive).length;
        document.getElementById('activeCount').textContent = `${activeCount}/${this.maxActivePlayers}`;
    }

    formatTime(ms) {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const milliseconds = Math.floor((ms % 1000) / 100);
        
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${milliseconds}`;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    saveToStorage() {
        const data = this.players.map(player => ({
            name: player.name,
            number: player.number,
            id: player.id,
            elapsedTime: player.elapsedTime,
            isRunning: player.isRunning,
            isActive: player.isActive,
            startTime: player.isRunning ? player.startTime : null,
            fouls: player.fouls,
            points: player.points,
            rebounds: player.rebounds
        }));
        localStorage.setItem('basketballTimers', JSON.stringify(data));
        localStorage.setItem('nextId', this.nextId.toString());
    }

    generateReport() {
        if (this.players.length === 0) {
            alert('No players in the roster. Add players first!');
            return;
        }

        // Sort players by number if available, otherwise by name
        const sortedPlayers = [...this.players].sort((a, b) => {
            if (a.number && b.number) {
                return parseInt(a.number) - parseInt(b.number);
            }
            return a.name.localeCompare(b.name);
        });

        const reportDate = new Date().toLocaleString();
        let html = `
            <div class="report-header">
                <h3>Basketball Game Report</h3>
                <p class="report-date">Generated: ${reportDate}</p>
            </div>
            <table class="report-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Player Name</th>
                        <th>Playing Time</th>
                        <th>Points</th>
                        <th>Rebounds</th>
                        <th>Fouls</th>
                    </tr>
                </thead>
                <tbody>
        `;

        let totalPoints = 0;
        let totalRebounds = 0;
        let totalFouls = 0;
        let totalTime = 0;

        sortedPlayers.forEach(player => {
            const timeFormatted = this.formatTime(player.elapsedTime);
            totalPoints += player.points;
            totalRebounds += player.rebounds;
            totalFouls += player.fouls;
            totalTime += player.elapsedTime;

            const foulClass = player.fouls >= 5 ? 'foul-limit-text' : (player.fouls >= 4 ? 'foul-warning-text' : '');
            html += `
                <tr>
                    <td>${player.number || '-'}</td>
                    <td>${this.escapeHtml(player.name)}</td>
                    <td>${timeFormatted}</td>
                    <td>${player.points}</td>
                    <td>${player.rebounds}</td>
                    <td class="${foulClass}">${player.fouls}</td>
                </tr>
            `;
        });

        html += `
                </tbody>
                <tfoot>
                    <tr class="report-total">
                        <td colspan="2"><strong>Team Totals</strong></td>
                        <td><strong>${this.formatTime(totalTime)}</strong></td>
                        <td><strong>${totalPoints}</strong></td>
                        <td><strong>${totalRebounds}</strong></td>
                        <td><strong>${totalFouls}</strong></td>
                    </tr>
                </tfoot>
            </table>
            <div class="report-summary">
                <h4>Summary</h4>
                <p>Total Players: ${this.players.length}</p>
                <p>Total Playing Time: ${this.formatTime(totalTime)}</p>
                <p>Total Points: ${totalPoints}</p>
                <p>Total Rebounds: ${totalRebounds}</p>
                <p>Total Fouls: ${totalFouls}</p>
            </div>
        `;

        document.getElementById('reportContent').innerHTML = html;
        document.getElementById('reportModal').style.display = 'block';
    }

    closeReportModal() {
        document.getElementById('reportModal').style.display = 'none';
    }

    downloadReport() {
        const reportDate = new Date().toLocaleString();
        const sortedPlayers = [...this.players].sort((a, b) => {
            if (a.number && b.number) {
                return parseInt(a.number) - parseInt(b.number);
            }
            return a.name.localeCompare(b.name);
        });

        let text = `BASKETBALL GAME REPORT\n`;
        text += `Generated: ${reportDate}\n`;
        text += `${'='.repeat(50)}\n\n`;

        text += `Player Statistics:\n`;
        text += `${'-'.repeat(50)}\n`;
        text += `${'#'.padEnd(5)} ${'Name'.padEnd(20)} ${'Time'.padEnd(12)} ${'PTS'.padEnd(5)} ${'REB'.padEnd(5)} ${'FLS'.padEnd(5)}\n`;
        text += `${'-'.repeat(50)}\n`;

        let totalPoints = 0;
        let totalRebounds = 0;
        let totalFouls = 0;
        let totalTime = 0;

        sortedPlayers.forEach(player => {
            const timeFormatted = this.formatTime(player.elapsedTime);
            totalPoints += player.points;
            totalRebounds += player.rebounds;
            totalFouls += player.fouls;
            totalTime += player.elapsedTime;

            const number = (player.number || '-').padEnd(4);
            const name = player.name.padEnd(19);
            const time = timeFormatted.padEnd(11);
            const points = String(player.points).padEnd(4);
            const rebounds = String(player.rebounds).padEnd(4);
            const fouls = String(player.fouls).padEnd(4);

            text += `${number} ${name} ${time} ${points} ${rebounds} ${fouls}\n`;
        });

        text += `${'-'.repeat(50)}\n`;
        text += `${'Team Totals'.padEnd(26)} ${this.formatTime(totalTime).padEnd(11)} ${String(totalPoints).padEnd(4)} ${String(totalRebounds).padEnd(4)} ${String(totalFouls).padEnd(4)}\n`;
        text += `${'='.repeat(50)}\n\n`;

        text += `Summary:\n`;
        text += `Total Players: ${this.players.length}\n`;
        text += `Total Playing Time: ${this.formatTime(totalTime)}\n`;
        text += `Total Points: ${totalPoints}\n`;
        text += `Total Rebounds: ${totalRebounds}\n`;
        text += `Total Fouls: ${totalFouls}\n`;

        // Create and download file
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `basketball-report-${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    downloadPdf() {
        if (typeof window.jspdf === 'undefined') {
            alert('PDF library not loaded. Please refresh the page and try again.');
            return;
        }

        const { jsPDF } = window.jspdf;
        const reportDate = new Date().toLocaleString();
        const sortedPlayers = [...this.players].sort((a, b) => {
            if (a.number && b.number) {
                return parseInt(a.number) - parseInt(b.number);
            }
            return a.name.localeCompare(b.name);
        });

        // Create PDF document
        const doc = new jsPDF();
        
        // Add title
        doc.setFontSize(18);
        doc.setTextColor(102, 126, 234); // #667eea
        doc.text('Basketball Game Report', 105, 20, { align: 'center' });
        
        // Add date
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text(`Generated: ${reportDate}`, 105, 30, { align: 'center' });
        
        // Prepare table data
        const tableData = [];
        let totalPoints = 0;
        let totalRebounds = 0;
        let totalFouls = 0;
        let totalTime = 0;

        sortedPlayers.forEach(player => {
            const timeFormatted = this.formatTime(player.elapsedTime);
            totalPoints += player.points;
            totalRebounds += player.rebounds;
            totalFouls += player.fouls;
            totalTime += player.elapsedTime;

            tableData.push([
                player.number || '-',
                player.name,
                timeFormatted,
                player.points.toString(),
                player.rebounds.toString(),
                player.fouls.toString()
            ]);
        });

        // Add totals row
        tableData.push([
            '',
            'TEAM TOTALS',
            this.formatTime(totalTime),
            totalPoints.toString(),
            totalRebounds.toString(),
            totalFouls.toString()
        ]);

        // Create table
        doc.autoTable({
            startY: 40,
            head: [['#', 'Player Name', 'Playing Time', 'Points', 'Rebounds', 'Fouls']],
            body: tableData,
            theme: 'striped',
            headStyles: {
                fillColor: [102, 126, 234], // #667eea
                textColor: 255,
                fontStyle: 'bold',
                fontSize: 10
            },
            bodyStyles: {
                fontSize: 9
            },
            alternateRowStyles: {
                fillColor: [250, 250, 250]
            },
            columnStyles: {
                0: { cellWidth: 15, halign: 'center' },
                1: { cellWidth: 60 },
                2: { cellWidth: 35, halign: 'center' },
                3: { cellWidth: 25, halign: 'center' },
                4: { cellWidth: 30, halign: 'center' },
                5: { cellWidth: 25, halign: 'center' }
            },
            didParseCell: function(data) {
                // Style the totals row
                if (data.row.index === tableData.length - 1) {
                    data.cell.styles.fillColor = [227, 242, 253]; // Light blue
                    data.cell.styles.fontStyle = 'bold';
                    data.cell.styles.textColor = [102, 126, 234];
                }
                // Highlight high fouls
                if (data.column.index === 5 && data.row.index < tableData.length - 1) {
                    const fouls = parseInt(data.cell.text[0]);
                    if (fouls >= 5) {
                        data.cell.styles.textColor = [244, 67, 54]; // Red
                        data.cell.styles.fontStyle = 'bold';
                    } else if (fouls >= 4) {
                        data.cell.styles.textColor = [255, 152, 0]; // Orange
                        data.cell.styles.fontStyle = 'bold';
                    }
                }
            }
        });

        // Add summary section
        const finalY = doc.lastAutoTable.finalY + 15;
        doc.setFontSize(12);
        doc.setTextColor(102, 126, 234);
        doc.text('Summary', 14, finalY);
        
        doc.setFontSize(10);
        doc.setTextColor(0, 0, 0);
        doc.text(`Total Players: ${this.players.length}`, 14, finalY + 10);
        doc.text(`Total Playing Time: ${this.formatTime(totalTime)}`, 14, finalY + 16);
        doc.text(`Total Points: ${totalPoints}`, 14, finalY + 22);
        doc.text(`Total Rebounds: ${totalRebounds}`, 14, finalY + 28);
        doc.text(`Total Fouls: ${totalFouls}`, 14, finalY + 34);

        // Save PDF
        const fileName = `basketball-report-${new Date().toISOString().split('T')[0]}.pdf`;
        doc.save(fileName);
    }

    loadFromStorage() {
        const saved = localStorage.getItem('basketballTimers');
        const nextId = localStorage.getItem('nextId');
        
        if (nextId) {
            this.nextId = parseInt(nextId);
        }

        if (saved) {
            try {
                const data = JSON.parse(saved);
                data.forEach(playerData => {
                    const player = new PlayerTimer(playerData.name, playerData.number || '', playerData.id);
                    player.elapsedTime = playerData.elapsedTime || 0;
                    player.isActive = playerData.isActive || false;
                    player.fouls = playerData.fouls || 0;
                    player.points = playerData.points || 0;
                    player.rebounds = playerData.rebounds || 0;
                    
                    if (playerData.isRunning && playerData.startTime) {
                        // Calculate elapsed time if timer was running
                        const timeSinceStart = Date.now() - playerData.startTime;
                        player.elapsedTime = playerData.elapsedTime + timeSinceStart;
                        if (player.isActive) {
                            player.start();
                        }
                    }
                    
                    this.players.push(player);
                    
                    if (player.isActive) {
                        this.renderActivePlayer(player);
                    } else {
                        this.renderRosterPlayer(player);
                    }
                });
            } catch (e) {
                console.error('Error loading saved data:', e);
            }
        }
    }
}

// Initialize the tracker
const tracker = new BasketballTimeTracker();

// Update all displays periodically
setInterval(() => {
    tracker.players.forEach(player => {
        if (player.isRunning) {
            player.updateDisplay();
        }
        // Update roster time display
        if (!player.isActive) {
            const rosterItem = document.getElementById(`roster-${player.id}`);
            if (rosterItem) {
                const timeElement = rosterItem.querySelector('.roster-time');
                if (timeElement) {
                    timeElement.textContent = tracker.formatTime(player.elapsedTime);
                }
            }
        }
    });
}, 100);

// Register Service Worker for PWA functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Auto-detect if running on GitHub Pages (subdirectory) or root
        const swPath = window.location.pathname.includes('/') && 
                      window.location.pathname.split('/').filter(p => p).length > 1
            ? `${window.location.pathname.split('/').slice(0, -1).join('/')}/service-worker.js`
            : '/service-worker.js';
        
        navigator.serviceWorker.register(swPath)
            .then((registration) => {
                console.log('ServiceWorker registration successful');
            })
            .catch((error) => {
                console.log('ServiceWorker registration failed:', error);
            });
    });
}
