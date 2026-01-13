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
        this.rebounds = 0;
        // Shot statistics: {made: count, missed: count} for each type
        this.shots1pt = { made: 0, missed: 0 };
        this.shots2pt = { made: 0, missed: 0 };
        this.shots3pt = { made: 0, missed: 0 };
    }

    getTotalPoints() {
        return (this.shots1pt.made * 1) + (this.shots2pt.made * 2) + (this.shots3pt.made * 3);
    }

    getTotalShots() {
        return {
            made: this.shots1pt.made + this.shots2pt.made + this.shots3pt.made,
            missed: this.shots1pt.missed + this.shots2pt.missed + this.shots3pt.missed,
            total: this.shots1pt.made + this.shots1pt.missed + 
                   this.shots2pt.made + this.shots2pt.missed + 
                   this.shots3pt.made + this.shots3pt.missed
        };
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
        const shotsElement = document.getElementById(`shots-${this.id}`);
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
        if (shotsElement) {
            const totalPoints = this.getTotalPoints();
            shotsElement.textContent = totalPoints;
        }
        if (reboundsElement) reboundsElement.textContent = this.rebounds;
        
        // Update roster stats if player is not active
        if (!this.isActive) {
            const rosterItem = document.getElementById(`roster-${this.id}`);
            if (rosterItem) {
                const statsContainer = rosterItem.querySelector('.roster-stats-small');
                if (statsContainer) {
                    const foulClass = this.fouls >= 5 ? 'foul-limit-text' : (this.fouls >= 4 ? 'foul-warning-text' : '');
                    const totalPoints = this.getTotalPoints();
                    statsContainer.innerHTML = `
                        <span class="roster-stat">PTS: ${totalPoints}</span>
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

    addShot(type, made) {
        if (type === 1) {
            if (made) this.shots1pt.made++;
            else this.shots1pt.missed++;
        } else if (type === 2) {
            if (made) this.shots2pt.made++;
            else this.shots2pt.missed++;
        } else if (type === 3) {
            if (made) this.shots3pt.made++;
            else this.shots3pt.missed++;
        }
        this.updateStatsDisplay();
        // Force update the display immediately
        const shotsElement = document.getElementById(`shots-${this.id}`);
        if (shotsElement) {
            shotsElement.textContent = this.getTotalPoints();
        }
    }

    removeShot(type, made) {
        if (type === 1) {
            if (made && this.shots1pt.made > 0) this.shots1pt.made--;
            else if (!made && this.shots1pt.missed > 0) this.shots1pt.missed--;
        } else if (type === 2) {
            if (made && this.shots2pt.made > 0) this.shots2pt.made--;
            else if (!made && this.shots2pt.missed > 0) this.shots2pt.missed--;
        } else if (type === 3) {
            if (made && this.shots3pt.made > 0) this.shots3pt.made--;
            else if (!made && this.shots3pt.missed > 0) this.shots3pt.missed--;
        }
        this.updateStatsDisplay();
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
        this.currentPeriod = 1;
        this.maxPeriods = 4;
        this.extraTimePeriods = 0;
        this.gameEnded = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadFromStorage();
        this.updateActiveCount();
        this.updatePeriodButton();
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

        document.getElementById('newGameBtn').addEventListener('click', () => {
            this.openNewGameModal();
        });

        document.getElementById('confirmNewGameBtn').addEventListener('click', () => {
            this.startNewGame();
        });

        document.getElementById('cancelNewGameBtn').addEventListener('click', () => {
            this.closeNewGameModal();
        });

        // Close new game modal
        const newGameClose = document.querySelector('.new-game-close');
        if (newGameClose) {
            newGameClose.addEventListener('click', () => {
                this.closeNewGameModal();
            });
        }

        document.getElementById('endPeriodBtn').addEventListener('click', () => {
            this.openPeriodModal();
        });

        document.getElementById('confirmPeriodBtn').addEventListener('click', () => {
            this.confirmEndPeriod();
        });

        document.getElementById('cancelPeriodBtn').addEventListener('click', () => {
            this.closePeriodModal();
        });

        document.getElementById('extraTimeBtn').addEventListener('click', () => {
            this.startExtraTime();
        });

        document.getElementById('endGameBtn').addEventListener('click', () => {
            this.endGame();
        });

        // Close period modal
        const periodClose = document.querySelector('.period-close');
        if (periodClose) {
            periodClose.addEventListener('click', () => {
                this.closePeriodModal();
            });
        }

        // Close game end modal
        const gameEndClose = document.querySelector('.game-end-close');
        if (gameEndClose) {
            gameEndClose.addEventListener('click', () => {
                document.getElementById('gameEndModal').style.display = 'none';
            });
        }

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

        document.getElementById('downloadImageBtn').addEventListener('click', () => {
            this.downloadImage();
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
            // Close shot dropdowns when clicking outside
            if (!e.target.closest('.stat-item-shot') && !e.target.closest('.shot-dropdown')) {
                document.querySelectorAll('.shot-dropdown').forEach(dd => {
                    dd.style.display = 'none';
                });
                // Remove mobile overlay if exists
                const overlay = document.getElementById('shot-dropdown-overlay');
                if (overlay) {
                    overlay.remove();
                }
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
            // Show confirmation dialog
            const playerName = player.number ? `#${player.number} ${player.name}` : player.name;
            if (confirm(`Are you sure you want to remove ${playerName} from the roster?\n\nThis will delete all their statistics and cannot be undone.`)) {
                player.stop();
                this.players = this.players.filter(p => p.id !== id);
                this.removeRosterPlayer(id);
                this.removeActivePlayerCard(id);
                this.updateActiveCount();
                this.saveToStorage();
            }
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
                <span class="roster-stat">PTS: ${player.getTotalPoints()}</span>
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
        card.addEventListener('click', (e) => {
            // Only toggle if clicking on the card itself, not on buttons or interactive elements
            if (e.target === card || e.target.closest('.player-name') || e.target.closest('.timer-display')) {
                this.togglePlayerActive(player.id);
            }
        });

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
                <div class="stat-item stat-item-shot">
                    <div class="stat-label">Shots</div>
                    <button class="stat-btn-shot" onclick="event.stopPropagation(); tracker.toggleShotDropdown(${player.id})" title="Record Shot">
                        <span class="stat-value" id="shots-${player.id}">${player.getTotalPoints()}</span>
                    </button>
                    <div id="shot-dropdown-${player.id}" class="shot-dropdown" style="display: none;">
                        <div class="shot-option">
                            <span>1 Point</span>
                            <div class="shot-buttons">
                                <button class="shot-btn-made" data-player="${player.id}" data-type="1" data-made="true">✓</button>
                                <button class="shot-btn-missed" data-player="${player.id}" data-type="1" data-made="false">✗</button>
                            </div>
                        </div>
                        <div class="shot-option">
                            <span>2 Points</span>
                            <div class="shot-buttons">
                                <button class="shot-btn-made" data-player="${player.id}" data-type="2" data-made="true">✓</button>
                                <button class="shot-btn-missed" data-player="${player.id}" data-type="2" data-made="false">✗</button>
                            </div>
                        </div>
                        <div class="shot-option">
                            <span>3 Points</span>
                            <div class="shot-buttons">
                                <button class="shot-btn-made" data-player="${player.id}" data-type="3" data-made="true">✓</button>
                                <button class="shot-btn-missed" data-player="${player.id}" data-type="3" data-made="false">✗</button>
                            </div>
                        </div>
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
        
        // Event listeners are handled globally via document delegation
        // This ensures they work even when dropdowns are toggled and on iOS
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
        
        // Check if there are exactly 5 active players
        if (activePlayers.length !== this.maxActivePlayers) {
            alert(`You must have exactly ${this.maxActivePlayers} active players to start the watches.\n\nCurrently active: ${activePlayers.length}/${this.maxActivePlayers}`);
            return;
        }
        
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

    toggleShotDropdown(id) {
        const dropdown = document.getElementById(`shot-dropdown-${id}`);
        if (dropdown) {
            // Close all other dropdowns
            document.querySelectorAll('.shot-dropdown').forEach(dd => {
                if (dd.id !== `shot-dropdown-${id}`) {
                    dd.style.display = 'none';
                }
            });
            // Remove any existing overlays
            const existingOverlay = document.getElementById('shot-dropdown-overlay');
            if (existingOverlay) {
                existingOverlay.remove();
            }
            
            // Toggle current dropdown
            const isVisible = dropdown.style.display === 'block';
            dropdown.style.display = isVisible ? 'none' : 'block';
            
            // On mobile, position dropdown (works for both portrait and landscape)
            if (!isVisible && window.innerWidth <= 768) {
                // Position dropdown at bottom center - no overlay to block touches
                dropdown.style.position = 'fixed';
                dropdown.style.bottom = '20px';
                dropdown.style.left = '50%';
                dropdown.style.transform = 'translateX(-50%)';
                dropdown.style.top = 'auto';
                dropdown.style.right = 'auto';
                dropdown.style.zIndex = '99999'; // Very high z-index
                dropdown.style.pointerEvents = 'auto';
                dropdown.style.touchAction = 'manipulation';
                dropdown.style.width = '90%';
                dropdown.style.maxWidth = '320px';
                
                // Force all buttons in dropdown to be clickable - critical for portrait mode
                setTimeout(() => {
                    const buttons = dropdown.querySelectorAll('.shot-btn-made, .shot-btn-missed');
                    buttons.forEach(btn => {
                        btn.style.pointerEvents = 'auto';
                        btn.style.zIndex = '100000';
                        btn.style.position = 'relative';
                        btn.style.touchAction = 'manipulation';
                        // Ensure button is actually visible and clickable
                        btn.style.display = 'flex';
                        btn.style.opacity = '1';
                    });
                    
                    // Also ensure the dropdown container itself is clickable
                    dropdown.style.display = 'block';
                    dropdown.style.visibility = 'visible';
                }, 100);
            } else if (!isVisible) {
                dropdown.style.position = '';
                dropdown.style.bottom = '';
                dropdown.style.left = '';
                dropdown.style.transform = '';
                dropdown.style.top = '';
            } else {
                // Closing - remove overlay
                const overlay = document.getElementById('shot-dropdown-overlay');
                if (overlay) {
                    overlay.remove();
                }
            }
        }
    }

    recordShot(id, type, made) {
        console.log('recordShot called:', id, type, made); // Debug
        
        const player = this.players.find(p => p.id === id);
        if (!player) {
            console.error('Player not found:', id);
            return;
        }
        
        // Record the shot
        const oldPoints = player.getTotalPoints();
        player.addShot(type, made);
        const newPoints = player.getTotalPoints();
        console.log('Points updated:', oldPoints, '->', newPoints); // Debug
        
        // Force immediate display update
        player.updateStatsDisplay();
        
        // Also manually update the shots display element
        const shotsElement = document.getElementById(`shots-${id}`);
        if (shotsElement) {
            shotsElement.textContent = player.getTotalPoints();
            console.log('Updated shots element:', shotsElement.textContent); // Debug
        } else {
            console.error('Shots element not found:', `shots-${id}`); // Debug
        }
        
        // Update roster if player is not active
        if (!player.isActive) {
            const rosterItem = document.getElementById(`roster-${player.id}`);
            if (rosterItem) {
                const statsContainer = rosterItem.querySelector('.roster-stats-small');
                if (statsContainer) {
                    const foulClass = player.fouls >= 5 ? 'foul-limit-text' : (player.fouls >= 4 ? 'foul-warning-text' : '');
                    const totalPoints = player.getTotalPoints();
                    statsContainer.innerHTML = `
                        <span class="roster-stat">PTS: ${totalPoints}</span>
                        <span class="roster-stat">REB: ${player.rebounds}</span>
                        <span class="roster-stat ${foulClass}">FLS: ${player.fouls}</span>
                    `;
                }
            }
        }
        
        // Close dropdown after recording (with delay to ensure click registered)
        setTimeout(() => {
            const dropdown = document.getElementById(`shot-dropdown-${id}`);
            if (dropdown) {
                dropdown.style.display = 'none';
            }
            // Remove mobile overlay if exists
            const overlay = document.getElementById('shot-dropdown-overlay');
            if (overlay) {
                overlay.remove();
            }
        }, 300);
        
        this.saveToStorage();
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
            rebounds: player.rebounds,
            shots1pt: player.shots1pt,
            shots2pt: player.shots2pt,
            shots3pt: player.shots3pt
        }));
        localStorage.setItem('basketballTimers', JSON.stringify(data));
        localStorage.setItem('nextId', this.nextId.toString());
        localStorage.setItem('currentPeriod', this.currentPeriod.toString());
        localStorage.setItem('extraTimePeriods', this.extraTimePeriods.toString());
        localStorage.setItem('gameEnded', this.gameEnded.toString());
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
        const totalPeriods = this.currentPeriod - 1;
        const periodText = totalPeriods <= this.maxPeriods 
            ? `${totalPeriods} Period${totalPeriods > 1 ? 's' : ''}`
            : `${this.maxPeriods} Periods + ${this.extraTimePeriods} Extra Time Period${this.extraTimePeriods > 1 ? 's' : ''}`;
        
        let html = `
            <div class="report-header">
                <h3>Basketball Game Report</h3>
                <p class="report-date">Generated: ${reportDate}</p>
                <p class="report-periods"><strong>Game Duration: ${periodText}</strong></p>
            </div>
            <table class="report-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Player Name</th>
                        <th>Playing Time</th>
                        <th>Points</th>
                        <th>1PT</th>
                        <th>2/3PT</th>
                        <th>FG%</th>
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
        let total1ptMade = 0, total1ptMissed = 0;
        let total2ptMade = 0, total2ptMissed = 0;
        let total3ptMade = 0, total3ptMissed = 0;

        sortedPlayers.forEach(player => {
            const timeFormatted = this.formatTime(player.elapsedTime);
            const playerPoints = player.getTotalPoints();
            const shots1pt = `${player.shots1pt.made}/${player.shots1pt.made + player.shots1pt.missed}`;
            const shots2ptMade = player.shots2pt.made;
            const shots2ptMissed = player.shots2pt.missed;
            const shots3ptMade = player.shots3pt.made;
            const shots3ptMissed = player.shots3pt.missed;
            const shots23ptMade = shots2ptMade + shots3ptMade;
            const shots23ptMissed = shots2ptMissed + shots3ptMissed;
            const shots23pt = `${shots23ptMade}/${shots23ptMade + shots23ptMissed}`;
            // FG% only includes 2PT and 3PT (field goals), not 1PT (free throws)
            const fgAttempted = shots23ptMade + shots23ptMissed;
            const fgPercent = fgAttempted > 0 ? ((shots23ptMade / fgAttempted) * 100).toFixed(1) : '0.0';
            
            totalPoints += playerPoints;
            totalRebounds += player.rebounds;
            totalFouls += player.fouls;
            totalTime += player.elapsedTime;
            total1ptMade += player.shots1pt.made;
            total1ptMissed += player.shots1pt.missed;
            total2ptMade += shots2ptMade;
            total2ptMissed += shots2ptMissed;
            total3ptMade += shots3ptMade;
            total3ptMissed += shots3ptMissed;

            const foulClass = player.fouls >= 5 ? 'foul-limit-text' : (player.fouls >= 4 ? 'foul-warning-text' : '');
            html += `
                <tr>
                    <td>${player.number || '-'}</td>
                    <td>${this.escapeHtml(player.name)}</td>
                    <td>${timeFormatted}</td>
                    <td><strong>${playerPoints}</strong></td>
                    <td>${shots1pt}</td>
                    <td>${shots23pt}</td>
                    <td>${fgPercent}%</td>
                    <td>${player.rebounds}</td>
                    <td class="${foulClass}">${player.fouls}</td>
                </tr>
            `;
        });

        const total23ptMade = total2ptMade + total3ptMade;
        const total23ptMissed = total2ptMissed + total3ptMissed;
        // FG% only includes 2PT and 3PT (field goals), not 1PT (free throws)
        const totalFgAttempted = total23ptMade + total23ptMissed;
        const totalFgPercent = totalFgAttempted > 0 ? ((total23ptMade / totalFgAttempted) * 100).toFixed(1) : '0.0';

        html += `
                </tbody>
                <tfoot>
                    <tr class="report-total">
                        <td colspan="2"><strong>Team Totals</strong></td>
                        <td><strong>${this.formatTime(totalTime)}</strong></td>
                        <td><strong>${totalPoints}</strong></td>
                        <td><strong>${total1ptMade}/${total1ptMade + total1ptMissed}</strong></td>
                        <td><strong>${total23ptMade}/${total23ptMade + total23ptMissed}</strong></td>
                        <td><strong>${totalFgPercent}%</strong></td>
                        <td><strong>${totalRebounds}</strong></td>
                        <td><strong>${totalFouls}</strong></td>
                    </tr>
                </tfoot>
            </table>
            <div class="report-summary">
                <h4>Summary</h4>
                <p><strong>Game Duration: ${periodText}</strong></p>
                <p>Total Players: ${this.players.length}</p>
                <p>Total Playing Time: ${this.formatTime(totalTime)}</p>
                <p>Total Points: ${totalPoints}</p>
                <p>Field Goals (2/3PT): ${total23ptMade}/${totalFgAttempted} (${totalFgPercent}%)</p>
                <p>Free Throws (1PT): ${total1ptMade}/${total1ptMade + total1ptMissed}</p>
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

        const totalPeriods = this.currentPeriod - 1;
        const periodText = totalPeriods <= this.maxPeriods 
            ? `${totalPeriods} Period${totalPeriods > 1 ? 's' : ''}`
            : `${this.maxPeriods} Periods + ${this.extraTimePeriods} Extra Time Period${this.extraTimePeriods > 1 ? 's' : ''}`;

        let text = `BASKETBALL GAME REPORT\n`;
        text += `Generated: ${reportDate}\n`;
        text += `Game Duration: ${periodText}\n`;
        text += `${'='.repeat(50)}\n\n`;

        text += `Player Statistics:\n`;
        text += `${'-'.repeat(75)}\n`;
        text += `${'#'.padEnd(5)} ${'Name'.padEnd(20)} ${'Time'.padEnd(12)} ${'PTS'.padEnd(5)} ${'1PT'.padEnd(8)} ${'2/3PT'.padEnd(9)} ${'FG%'.padEnd(6)} ${'REB'.padEnd(5)} ${'FLS'.padEnd(5)}\n`;
        text += `${'-'.repeat(75)}\n`;

        let totalPoints = 0;
        let totalRebounds = 0;
        let totalFouls = 0;
        let totalTime = 0;
        let total1ptMade = 0, total1ptMissed = 0;
        let total2ptMade = 0, total2ptMissed = 0;
        let total3ptMade = 0, total3ptMissed = 0;

        sortedPlayers.forEach(player => {
            const timeFormatted = this.formatTime(player.elapsedTime);
            const playerPoints = player.getTotalPoints();
            const shots1pt = `${player.shots1pt.made}/${player.shots1pt.made + player.shots1pt.missed}`;
            const shots2ptMade = player.shots2pt.made;
            const shots2ptMissed = player.shots2pt.missed;
            const shots3ptMade = player.shots3pt.made;
            const shots3ptMissed = player.shots3pt.missed;
            const shots23ptMade = shots2ptMade + shots3ptMade;
            const shots23ptMissed = shots2ptMissed + shots3ptMissed;
            const shots23pt = `${shots23ptMade}/${shots23ptMade + shots23ptMissed}`;
            // FG% only includes 2PT and 3PT (field goals), not 1PT (free throws)
            const fgAttempted = shots23ptMade + shots23ptMissed;
            const fgPercent = fgAttempted > 0 ? ((shots23ptMade / fgAttempted) * 100).toFixed(1) : '0.0';
            
            totalPoints += playerPoints;
            totalRebounds += player.rebounds;
            totalFouls += player.fouls;
            totalTime += player.elapsedTime;
            total1ptMade += player.shots1pt.made;
            total1ptMissed += player.shots1pt.missed;
            total2ptMade += shots2ptMade;
            total2ptMissed += shots2ptMissed;
            total3ptMade += shots3ptMade;
            total3ptMissed += shots3ptMissed;

            const number = (player.number || '-').padEnd(4);
            const name = player.name.padEnd(19);
            const time = timeFormatted.padEnd(11);
            const points = String(playerPoints).padEnd(4);
            const rebounds = String(player.rebounds).padEnd(4);
            const fouls = String(player.fouls).padEnd(4);

            text += `${number} ${name} ${time} ${points} ${shots1pt.padEnd(7)} ${shots23pt.padEnd(8)} ${fgPercent.padEnd(5)}% ${rebounds} ${fouls}\n`;
        });

        const total23ptMade = total2ptMade + total3ptMade;
        const total23ptMissed = total2ptMissed + total3ptMissed;
        // FG% only includes 2PT and 3PT (field goals), not 1PT (free throws)
        const totalFgAttempted = total23ptMade + total23ptMissed;
        const totalFgPercent = totalFgAttempted > 0 ? ((total23ptMade / totalFgAttempted) * 100).toFixed(1) : '0.0';

        text += `${'-'.repeat(75)}\n`;
        text += `${'Team Totals'.padEnd(26)} ${this.formatTime(totalTime).padEnd(11)} ${String(totalPoints).padEnd(4)} ${`${total1ptMade}/${total1ptMade + total1ptMissed}`.padEnd(7)} ${`${total23ptMade}/${total23ptMade + total23ptMissed}`.padEnd(8)} ${totalFgPercent.padEnd(5)}% ${String(totalRebounds).padEnd(4)} ${String(totalFouls).padEnd(4)}\n`;
        text += `${'='.repeat(80)}\n\n`;

        text += `Summary:\n`;
        text += `Game Duration: ${periodText}\n`;
        text += `Total Players: ${this.players.length}\n`;
        text += `Total Playing Time: ${this.formatTime(totalTime)}\n`;
        text += `Total Points: ${totalPoints}\n`;
        text += `Field Goals (2/3PT): ${total23ptMade}/${totalFgAttempted} (${totalFgPercent}%)\n`;
        text += `Free Throws (1PT): ${total1ptMade}/${total1ptMade + total1ptMissed}\n`;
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

    downloadImage() {
        // Check for html2canvas in multiple ways
        let html2canvasLib = null;
        
        // Try different ways html2canvas might be available
        if (typeof html2canvas !== 'undefined') {
            html2canvasLib = html2canvas;
        } else if (typeof window.html2canvas !== 'undefined') {
            html2canvasLib = window.html2canvas;
        } else if (typeof window.html2canvas !== 'undefined' && window.html2canvas.default) {
            html2canvasLib = window.html2canvas.default;
        }
        
        if (!html2canvasLib) {
            // Try to load it dynamically
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
            script.onload = () => {
                // Retry after loading
                setTimeout(() => this.downloadImage(), 500);
            };
            script.onerror = () => {
                alert('Failed to load image export library. Please check your internet connection and try again.');
            };
            document.head.appendChild(script);
            return;
        }

        const reportContent = document.getElementById('reportContent');
        if (!reportContent) {
            alert('Report content not found.');
            return;
        }

        // Show loading message
        const downloadBtn = document.getElementById('downloadImageBtn');
        const originalText = downloadBtn.textContent;
        downloadBtn.textContent = 'Generating...';
        downloadBtn.disabled = true;

        // Helper function for iOS blob download
        const downloadImageBlob = (blob, filename) => {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.target = '_blank';
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            
            setTimeout(() => {
                alert('Image opened in new tab. Tap the share button (square with arrow) in Safari to save to Photos or Files.');
                document.body.removeChild(link);
                setTimeout(() => URL.revokeObjectURL(url), 1000);
            }, 500);
        };

        // Create a temporary container with full content (no scroll constraints) for better capture
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
        let tempContainer = null;
        let originalStyles = {};
        
        // Store original styles and remove constraints
        const reportModal = document.getElementById('reportModal');
        const reportModalContent = reportModal.querySelector('.report-modal-content');
        
        // Create a temporary container outside the modal with full content
        tempContainer = document.createElement('div');
        tempContainer.style.cssText = `
            position: absolute;
            left: -9999px;
            top: 0;
            width: ${Math.max(reportContent.scrollWidth, 800)}px;
            min-width: 800px;
            background: white;
            padding: 30px;
            box-sizing: border-box;
            overflow: visible;
        `;
        
        // Clone the content with all styles preserved
        tempContainer.innerHTML = reportContent.innerHTML;
        
        // Copy computed styles to preserve appearance
        const computedStyle = window.getComputedStyle(reportContent);
        tempContainer.style.fontFamily = computedStyle.fontFamily;
        tempContainer.style.fontSize = computedStyle.fontSize;
        tempContainer.style.color = computedStyle.color;
        tempContainer.style.backgroundColor = computedStyle.backgroundColor;
        
        document.body.appendChild(tempContainer);
        
        // Wait for rendering
        setTimeout(() => {
            captureImage();
        }, 500);
        
        function captureImage() {
            // Force layout recalculation
            tempContainer.offsetHeight;
            
            // Get actual content dimensions - ensure we capture full width and height
            const contentWidth = Math.max(tempContainer.scrollWidth, tempContainer.offsetWidth, 800);
            const contentHeight = Math.max(tempContainer.scrollHeight, tempContainer.offsetHeight);
            
            // Configure html2canvas options to capture full content
            const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
            const options = {
                backgroundColor: '#ffffff',
                scale: 2,
                useCORS: true,
                logging: false,
                allowTaint: false,
                foreignObjectRendering: false,
                removeContainer: false,
                imageTimeout: 20000,
                width: contentWidth,
                height: contentHeight,
                windowWidth: contentWidth,
                windowHeight: contentHeight,
                x: 0,
                y: 0,
                scrollX: 0,
                scrollY: 0,
                onclone: (clonedDoc) => {
                    // Ensure tables are properly sized in the clone
                    const clonedTables = clonedDoc.querySelectorAll('.report-table');
                    clonedTables.forEach(table => {
                        table.style.width = '100%';
                        table.style.tableLayout = 'auto';
                        table.style.borderCollapse = 'collapse';
                    });
                    // Ensure container doesn't have overflow constraints
                    const clonedContainer = clonedDoc.body.querySelector('div[style*="left: -9999px"]');
                    if (clonedContainer) {
                        clonedContainer.style.overflow = 'visible';
                        clonedContainer.style.width = contentWidth + 'px';
                    }
                }
            };

            html2canvasLib(tempContainer, options).then(canvas => {
                // Clean up temporary container if created
                if (tempContainer && tempContainer.parentNode) {
                    tempContainer.parentNode.removeChild(tempContainer);
                }
                
                // Check if canvas is blank
                const ctx = canvas.getContext('2d');
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const hasContent = imageData.data.some((channel, index) => {
                    return index % 4 !== 3 && channel !== 255; // Check if not all white
                });
                
                if (!hasContent || canvas.width === 0 || canvas.height === 0) {
                    alert('Failed to capture content. Please try scrolling to the top of the report and try again.');
                    downloadBtn.textContent = originalText;
                    downloadBtn.disabled = false;
                    return;
                }
                
                // Convert canvas to blob
                canvas.toBlob((blob) => {
                if (!blob) {
                    alert('Failed to generate image.');
                    downloadBtn.textContent = originalText;
                    downloadBtn.disabled = false;
                    return;
                }

                const fileName = `basketball-report-${new Date().toISOString().split('T')[0]}.png`;
                
                // Detect iOS Safari
                const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
                const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
                
                if (isIOS && isSafari) {
                    // For iOS Safari: Use Web Share API
                    if (navigator.share && navigator.canShare) {
                        const file = new File([blob], fileName, { type: 'image/png' });
                        if (navigator.canShare({ files: [file] })) {
                            navigator.share({
                                title: 'Basketball Game Report',
                                text: 'Game statistics report',
                                files: [file]
                            }).then(() => {
                                downloadBtn.textContent = originalText;
                                downloadBtn.disabled = false;
                            }).catch(err => {
                                console.log('Share cancelled or failed:', err);
                                // Fallback to blob URL
                                downloadImageBlob(blob, fileName);
                                downloadBtn.textContent = originalText;
                                downloadBtn.disabled = false;
                            });
                            return;
                        }
                    }
                    
                    // Fallback for iOS: Open in new tab
                    downloadImageBlob(blob, fileName);
                    downloadBtn.textContent = originalText;
                    downloadBtn.disabled = false;
                } else {
                    // For other browsers: Direct download
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = fileName;
                    link.style.display = 'none';
                    document.body.appendChild(link);
                    link.click();
                    setTimeout(() => {
                        document.body.removeChild(link);
                        URL.revokeObjectURL(url);
                    }, 100);
                    downloadBtn.textContent = originalText;
                    downloadBtn.disabled = false;
                }
            }, 'image/png', 0.95);
            }).catch(err => {
                // Clean up temporary container if created
                if (tempContainer && tempContainer.parentNode) {
                    tempContainer.parentNode.removeChild(tempContainer);
                }
                console.error('Image generation failed:', err);
                alert('Failed to generate image. Please try again. Error: ' + err.message);
                downloadBtn.textContent = originalText;
                downloadBtn.disabled = false;
            });
        }
    }

    // PDF function removed - using image export instead

    loadFromStorage() {
        const saved = localStorage.getItem('basketballTimers');
        const nextId = localStorage.getItem('nextId');
        
        if (nextId) {
            this.nextId = parseInt(nextId);
        }

        // Load period data
        const savedPeriod = localStorage.getItem('currentPeriod');
        if (savedPeriod) {
            this.currentPeriod = parseInt(savedPeriod);
        }
        const savedExtraTime = localStorage.getItem('extraTimePeriods');
        if (savedExtraTime) {
            this.extraTimePeriods = parseInt(savedExtraTime);
        }
        const savedGameEnded = localStorage.getItem('gameEnded');
        if (savedGameEnded) {
            this.gameEnded = savedGameEnded === 'true';
        }

        if (saved) {
            try {
                const data = JSON.parse(saved);
                data.forEach(playerData => {
                    const player = new PlayerTimer(playerData.name, playerData.number || '', playerData.id);
                    player.elapsedTime = playerData.elapsedTime || 0;
                    player.isActive = playerData.isActive || false;
                    player.fouls = playerData.fouls || 0;
                    player.rebounds = playerData.rebounds || 0;
                    // Load shot statistics
                    player.shots1pt = playerData.shots1pt || { made: 0, missed: 0 };
                    player.shots2pt = playerData.shots2pt || { made: 0, missed: 0 };
                    player.shots3pt = playerData.shots3pt || { made: 0, missed: 0 };
                    // Backward compatibility: if old points data exists, convert to shots
                    if (playerData.points && !playerData.shots1pt && !playerData.shots2pt && !playerData.shots3pt) {
                        player.shots2pt.made = playerData.points;
                    }
                    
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

    updatePeriodButton() {
        const periodBtn = document.getElementById('endPeriodBtn');
        const periodNumber = document.getElementById('periodNumber');
        const currentPeriodDisplay = document.getElementById('currentPeriodDisplay');
        
        // Update the period indicator in the header
        if (currentPeriodDisplay) {
            if (this.gameEnded) {
                currentPeriodDisplay.textContent = 'Game Ended';
            } else if (this.currentPeriod > this.maxPeriods) {
                const extraPeriodNum = this.currentPeriod - this.maxPeriods;
                currentPeriodDisplay.textContent = `Extra Time ${extraPeriodNum}`;
            } else {
                currentPeriodDisplay.textContent = this.currentPeriod;
            }
        }
        
        // Update the period button - preserve the span structure
        if (periodBtn) {
            if (this.gameEnded) {
                periodBtn.disabled = true;
                periodBtn.innerHTML = 'Game Ended';
            } else if (this.currentPeriod > this.maxPeriods) {
                const extraPeriodNum = this.currentPeriod - this.maxPeriods;
                periodBtn.innerHTML = `End of <span id="periodNumber">Extra Time ${extraPeriodNum}</span>`;
                periodBtn.disabled = false;
            } else {
                periodBtn.innerHTML = `End of <span id="periodNumber">${this.currentPeriod}</span> Period`;
                periodBtn.disabled = false;
            }
        }
    }

    openPeriodModal() {
        if (this.gameEnded) {
            alert('Game has already ended.');
            return;
        }

        const periodModal = document.getElementById('periodModal');
        const confirmPeriodNumber = document.getElementById('confirmPeriodNumber');
        
        if (this.currentPeriod > this.maxPeriods) {
            const extraPeriodNum = this.currentPeriod - this.maxPeriods;
            confirmPeriodNumber.textContent = `Extra Time ${extraPeriodNum}`;
        } else {
            confirmPeriodNumber.textContent = this.currentPeriod;
        }
        
        periodModal.style.display = 'block';
    }

    closePeriodModal() {
        document.getElementById('periodModal').style.display = 'none';
    }

    confirmEndPeriod() {
        this.closePeriodModal();
        
        // Stop all active timers when ending a period
        this.stopAll();
        
        if (this.currentPeriod === this.maxPeriods) {
            // After 4th period, show game end modal
            const gameEndModal = document.getElementById('gameEndModal');
            const gameEndText = gameEndModal.querySelector('p');
            if (gameEndText) {
                gameEndText.textContent = 'Period 4 has ended. What would you like to do?';
            }
            gameEndModal.style.display = 'block';
        } else if (this.currentPeriod > this.maxPeriods) {
            // After extra time period, ask if continue or end game
            const gameEndModal = document.getElementById('gameEndModal');
            const gameEndText = gameEndModal.querySelector('p');
            const extraPeriodNum = this.currentPeriod - this.maxPeriods;
            if (gameEndText) {
                gameEndText.textContent = `Extra Time ${extraPeriodNum} has ended. What would you like to do?`;
            }
            gameEndModal.style.display = 'block';
        } else {
            // Regular period end (periods 1-3)
            this.currentPeriod++;
            this.updatePeriodButton();
            this.saveToStorage();
        }
    }

    startExtraTime() {
        document.getElementById('gameEndModal').style.display = 'none';
        this.extraTimePeriods++;
        this.currentPeriod++;
        this.updatePeriodButton();
        this.saveToStorage();
        // Note: Timers remain stopped after period end, user can start them again if needed
    }

    endGame() {
        document.getElementById('gameEndModal').style.display = 'none';
        this.gameEnded = true;
        this.updatePeriodButton();
        this.saveToStorage();
        alert('Game has ended. You can now generate the final report.');
    }

    openNewGameModal() {
        document.getElementById('newGameModal').style.display = 'block';
    }

    closeNewGameModal() {
        document.getElementById('newGameModal').style.display = 'none';
    }

    startNewGame() {
        this.closeNewGameModal();
        
        // Stop all timers
        this.players.forEach(player => {
            if (player.isRunning) {
                player.stop();
            }
        });
        
        // Clear all players
        this.players = [];
        this.nextId = 1;
        
        // Reset period tracking
        this.currentPeriod = 1;
        this.extraTimePeriods = 0;
        this.gameEnded = false;
        
        // Clear UI
        document.getElementById('rosterContainer').innerHTML = '';
        document.getElementById('activePlayersContainer').innerHTML = '';
        
        // Update UI
        this.updateActiveCount();
        this.updatePeriodButton();
        
        // Clear localStorage
        localStorage.removeItem('basketballTimers');
        localStorage.removeItem('nextId');
        localStorage.removeItem('currentPeriod');
        localStorage.removeItem('extraTimePeriods');
        localStorage.removeItem('gameEnded');
        
        // Close report modal if open
        this.closeReportModal();
        
        alert('New game started! All data has been reset.');
    }
}

// Authentication
const AUTH_USERNAME = 'Buskilz';
const AUTH_PASSWORD = 'Ss421989';

function checkAuth() {
    const isAuthenticated = localStorage.getItem('basketballAuth') === 'true';
    if (isAuthenticated) {
        showMainApp();
    } else {
        showLogin();
    }
}

function showLogin() {
    document.getElementById('loginModal').style.display = 'block';
    document.getElementById('mainContainer').style.display = 'none';
}

function showMainApp() {
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('mainContainer').style.display = 'block';
}

function handleLogin() {
    const username = document.getElementById('usernameInput').value.trim();
    const password = document.getElementById('passwordInput').value;
    const errorDiv = document.getElementById('loginError');
    
    if (username === AUTH_USERNAME && password === AUTH_PASSWORD) {
        localStorage.setItem('basketballAuth', 'true');
        errorDiv.style.display = 'none';
        showMainApp();
    } else {
        errorDiv.textContent = 'Invalid username or password';
        errorDiv.style.display = 'block';
        document.getElementById('passwordInput').value = '';
    }
}

// Initialize the tracker (will be initialized after auth)
let tracker;

// Initialize authentication on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

function initializeTracker() {
    if (!tracker) {
        tracker = new BasketballTimeTracker();
        window.tracker = tracker;
    }
}

// Update showMainApp to initialize tracker
const originalShowMainApp = showMainApp;
showMainApp = function() {
    originalShowMainApp();
    initializeTracker();
};

function initApp() {
    checkAuth();
    
    // Login button event
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', handleLogin);
    }
    
    // Enter key support for login
    const usernameInput = document.getElementById('usernameInput');
    const passwordInput = document.getElementById('passwordInput');
    
    if (usernameInput) {
        usernameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                if (passwordInput) passwordInput.focus();
            }
        });
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleLogin();
            }
        });
    }
    
    // Initialize tracker only if authenticated
    if (localStorage.getItem('basketballAuth') === 'true') {
        initializeTracker();
    }
}

// Global event delegation for shot buttons (works even when dropdowns are toggled)
// This is more reliable on iOS than inline handlers
document.addEventListener('click', (e) => {
    const btn = e.target.closest('.shot-btn-made, .shot-btn-missed');
    if (btn) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        
        const playerId = parseInt(btn.getAttribute('data-player'));
        const shotType = parseInt(btn.getAttribute('data-type'));
        const made = btn.getAttribute('data-made') === 'true';
        
        if (playerId && shotType !== null) {
            console.log('Global click handler:', playerId, shotType, made);
            tracker.recordShot(playerId, shotType, made);
        }
        return false;
    }
}, true);

// Also handle touch events for iOS - this is critical for iPhone
document.addEventListener('touchend', (e) => {
    const btn = e.target.closest('.shot-btn-made, .shot-btn-missed');
    if (btn) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        
        const playerId = parseInt(btn.getAttribute('data-player'));
        const shotType = parseInt(btn.getAttribute('data-type'));
        const made = btn.getAttribute('data-made') === 'true';
        
        if (playerId && shotType !== null) {
            console.log('Global touch handler:', playerId, shotType, made);
            tracker.recordShot(playerId, shotType, made);
        }
        return false;
    }
}, { passive: false, capture: true });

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
    // Register immediately, don't wait for load event (better for iOS)
    const registerServiceWorker = () => {
        // Auto-detect if running on GitHub Pages (subdirectory) or root
        let swPath = './service-worker.js';
        
        // If we're in a subdirectory, adjust the path
        const pathParts = window.location.pathname.split('/').filter(p => p);
        if (pathParts.length > 1 && pathParts[pathParts.length - 1] !== 'index.html') {
            // We're in a subdirectory
            const basePath = '/' + pathParts.slice(0, -1).join('/') + '/';
            swPath = basePath + 'service-worker.js';
        } else if (pathParts.length > 0 && pathParts[pathParts.length - 1] === 'index.html') {
            // We're accessing index.html directly in a subdirectory
            const basePath = '/' + pathParts.slice(0, -1).join('/') + '/';
            swPath = basePath + 'service-worker.js';
        }
        
        navigator.serviceWorker.register(swPath, { scope: './' })
            .then((registration) => {
                console.log('ServiceWorker registration successful with scope:', registration.scope);
                // Update service worker if a new one is available
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            // New service worker available, but don't force reload
                            console.log('New service worker available');
                        }
                    });
                });
            })
            .catch((error) => {
                console.log('ServiceWorker registration failed:', error);
            });
    };
    
    // Register immediately for better iOS support
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', registerServiceWorker);
    } else {
        registerServiceWorker();
    }
}
