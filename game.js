// 五子棋游戏核心类
class GomokuGame {
    constructor() {
        this.boardSize = 15;
        this.cellSize = 40;
        this.board = [];
        this.currentPlayer = 'black'; // 'black' or 'white'
        this.gameOver = false;
        this.moveHistory = [];
        this.winner = null;
        
        // 技能系统
        this.skills = {
            sandstorm: { used: false, name: '飞沙走石', player: null },
            stillwater: { used: false, name: '静如止水', player: null },
            mountain: { used: false, name: '力拔山兮', player: null },
            comeback: { used: false, name: '东山再起', player: null },
            reverse: { used: false, name: '两极反转', player: null }
        };
        this.skillUsedThisTurn = false;
        this.skipNextTurn = false;
        this.isSelectingPiece = false;
        this.currentSkill = null;
        
        this.canvas = document.getElementById('gameBoard');
        this.ctx = this.canvas.getContext('2d');
        
        this.initBoard();
        this.setupEventListeners();
        this.drawBoard();
        this.updateUI();
        this.playSound('start');
    }
    
    initBoard() {
        this.board = [];
        for (let i = 0; i < this.boardSize; i++) {
            this.board[i] = [];
            for (let j = 0; j < this.boardSize; j++) {
                this.board[i][j] = null;
            }
        }
    }
    
    setupEventListeners() {
        // 棋盘点击事件
        this.canvas.addEventListener('click', (e) => this.handleBoardClick(e));
        
        // 技能按钮事件
        document.querySelectorAll('.skill-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleSkillClick(e));
        });
        
        // 控制按钮事件
        document.getElementById('resetBtn').addEventListener('click', () => this.resetGame());
        document.getElementById('undoBtn').addEventListener('click', () => this.undoMove());
        
        // 模态框事件
        document.getElementById('confirmSkill').addEventListener('click', () => this.confirmSkill());
        document.getElementById('cancelSkill').addEventListener('click', () => this.cancelSkill());
        document.getElementById('gameOverBtn').addEventListener('click', () => this.resetGame());
    }
    
    handleBoardClick(e) {
        if (this.gameOver) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const col = Math.round((x - this.cellSize / 2) / this.cellSize);
        const row = Math.round((y - this.cellSize / 2) / this.cellSize);
        
        if (row >= 0 && row < this.boardSize && col >= 0 && col < this.boardSize) {
            if (this.isSelectingPiece) {
                this.handlePieceSelection(row, col);
            } else {
                this.makeMove(row, col);
            }
        }
    }
    
    makeMove(row, col) {
        if (this.board[row][col] !== null) return;
        
        // 检查是否需要跳过回合（静如止水技能效果）
        if (this.skipNextTurn) {
            this.skipNextTurn = false;
            this.addSkillLog(this.currentPlayer === 'black' ? '白' : '黑', '回合被跳过');
            this.playSound('skip');
            return;
        }
        
        this.board[row][col] = this.currentPlayer;
        this.moveHistory.push({ row, col, player: this.currentPlayer });
        this.playSound('place');
        
        this.drawBoard();
        
        if (this.checkWin(row, col)) {
            this.endGame(this.currentPlayer);
            return;
        }
        
        if (this.checkDraw()) {
            this.endGame('draw');
            return;
        }
        
        this.switchPlayer();
        this.skillUsedThisTurn = false;
        this.updateUI();
    }
    
    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'black' ? 'white' : 'black';
    }
    
    checkWin(row, col) {
        const directions = [
            [[0, 1], [0, -1]],   // 横向
            [[1, 0], [-1, 0]],   // 纵向
            [[1, 1], [-1, -1]],  // 斜向 \
            [[1, -1], [-1, 1]]   // 斜向 /
        ];
        
        for (let dir of directions) {
            let count = 1;
            for (let [dx, dy] of dir) {
                let newRow = row + dx;
                let newCol = col + dy;
                while (newRow >= 0 && newRow < this.boardSize && 
                       newCol >= 0 && newCol < this.boardSize && 
                       this.board[newRow][newCol] === this.currentPlayer) {
                    count++;
                    newRow += dx;
                    newCol += dy;
                }
            }
            if (count >= 5) return true;
        }
        return false;
    }
    
    checkDraw() {
        for (let i = 0; i < this.boardSize; i++) {
            for (let j = 0; j < this.boardSize; j++) {
                if (this.board[i][j] === null) return false;
            }
        }
        return true;
    }
    
    drawBoard() {
        const ctx = this.ctx;
        const size = this.cellSize;
        
        // 清空画布
        ctx.fillStyle = '#dcb35c';
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 绘制网格线
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 1;
        
        for (let i = 0; i < this.boardSize; i++) {
            // 横线
            ctx.beginPath();
            ctx.moveTo(size / 2, size / 2 + i * size);
            ctx.lineTo(size / 2 + (this.boardSize - 1) * size, size / 2 + i * size);
            ctx.stroke();
            
            // 竖线
            ctx.beginPath();
            ctx.moveTo(size / 2 + i * size, size / 2);
            ctx.lineTo(size / 2 + i * size, size / 2 + (this.boardSize - 1) * size);
            ctx.stroke();
        }
        
        // 绘制星位
        const starPoints = [[3, 3], [3, 11], [11, 3], [11, 11], [7, 7]];
        ctx.fillStyle = '#000';
        starPoints.forEach(([row, col]) => {
            ctx.beginPath();
            ctx.arc(size / 2 + col * size, size / 2 + row * size, 4, 0, Math.PI * 2);
            ctx.fill();
        });
        
        // 绘制棋子
        for (let i = 0; i < this.boardSize; i++) {
            for (let j = 0; j < this.boardSize; j++) {
                if (this.board[i][j] !== null) {
                    this.drawPiece(i, j, this.board[i][j]);
                }
            }
        }
        
        // 标记最后一步
        if (this.moveHistory.length > 0) {
            const lastMove = this.moveHistory[this.moveHistory.length - 1];
            ctx.strokeStyle = '#ff0000';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(
                size / 2 + lastMove.col * size,
                size / 2 + lastMove.row * size,
                size / 3,
                0,
                Math.PI * 2
            );
            ctx.stroke();
        }
    }
    
    drawPiece(row, col, color) {
        const ctx = this.ctx;
        const size = this.cellSize;
        const x = size / 2 + col * size;
        const y = size / 2 + row * size;
        const radius = size / 2.5;
        
        // 绘制阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 5;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        
        // 绘制棋子
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        
        if (color === 'black') {
            const gradient = ctx.createRadialGradient(x - 5, y - 5, 0, x, y, radius);
            gradient.addColorStop(0, '#555');
            gradient.addColorStop(1, '#000');
            ctx.fillStyle = gradient;
        } else {
            const gradient = ctx.createRadialGradient(x - 5, y - 5, 0, x, y, radius);
            gradient.addColorStop(0, '#fff');
            gradient.addColorStop(1, '#ddd');
            ctx.fillStyle = gradient;
        }
        
        ctx.fill();
        ctx.shadowColor = 'transparent';
        
        // 白棋添加边框
        if (color === 'white') {
            ctx.strokeStyle = '#999';
            ctx.lineWidth = 1;
            ctx.stroke();
        }
    }
    
    // 技能系统
    handleSkillClick(e) {
        const skillBtn = e.currentTarget;
        const skillId = skillBtn.dataset.skill;
        
        if (this.gameOver) return;
        if (this.skills[skillId].used) return;
        if (this.skillUsedThisTurn) {
            this.showMessage('本回合已使用过技能！');
            return;
        }
        
        this.currentSkill = skillId;
        this.showSkillConfirmation(skillId);
    }
    
    showSkillConfirmation(skillId) {
        const modal = document.getElementById('skillModal');
        const title = document.getElementById('modalTitle');
        const desc = document.getElementById('modalDescription');
        
        const skillNames = {
            sandstorm: '飞沙走石',
            stillwater: '静如止水',
            mountain: '力拔山兮',
            comeback: '东山再起',
            reverse: '两极反转'
        };
        
        const skillDescs = {
            sandstorm: '移除一个敌方棋子，棋子将被丢进什刹海！',
            stillwater: '跳过对方的下一回合，让你连续行动！',
            mountain: '立即获得胜利，展现你的绝对实力！',
            comeback: '在败局时重置游戏，东山再起！（需要在即将失败时使用）',
            reverse: '强制平局，你的棋面都变了！'
        };
        
        title.textContent = `确认使用【${skillNames[skillId]}】？`;
        desc.textContent = skillDescs[skillId];
        
        modal.classList.add('show');
    }
    
    confirmSkill() {
        const modal = document.getElementById('skillModal');
        modal.classList.remove('show');
        
        this.executeSkill(this.currentSkill);
    }
    
    cancelSkill() {
        const modal = document.getElementById('skillModal');
        modal.classList.remove('show');
        this.currentSkill = null;
    }
    
    executeSkill(skillId) {
        if (!skillId) return;
        
        const playerName = this.currentPlayer === 'black' ? '黑' : '白';
        
        switch(skillId) {
            case 'sandstorm':
                this.skillSandstorm();
                break;
            case 'stillwater':
                this.skillStillwater();
                break;
            case 'mountain':
                this.skillMountain();
                break;
            case 'comeback':
                this.skillComeback();
                break;
            case 'reverse':
                this.skillReverse();
                break;
        }
        
        this.skills[skillId].used = true;
        this.skills[skillId].player = this.currentPlayer;
        this.skillUsedThisTurn = true;
        this.addSkillLog(playerName, this.skills[skillId].name);
        this.updateUI();
        this.currentSkill = null;
    }
    
    // 【飞沙走石】移除敌方棋子
    skillSandstorm() {
        this.isSelectingPiece = true;
        this.canvas.classList.add('selecting');
        this.showMessage('请选择要移除的敌方棋子');
        this.playSound('skill');
    }
    
    handlePieceSelection(row, col) {
        const opponent = this.currentPlayer === 'black' ? 'white' : 'black';
        
        if (this.board[row][col] === opponent) {
            // 播放飞沙走石动画
            this.playSandstormAnimation(row, col);
            
            // 移除棋子
            this.board[row][col] = null;
            this.drawBoard();
            
            this.isSelectingPiece = false;
            this.canvas.classList.remove('selecting');
            this.playSound('remove');
        } else {
            this.showMessage('请选择敌方棋子！');
        }
    }
    
    playSandstormAnimation(row, col) {
        const size = this.cellSize;
        const rect = this.canvas.getBoundingClientRect();
        const x = rect.left + size / 2 + col * size;
        const y = rect.top + size / 2 + row * size;
        
        // 创建飞行的棋子动画
        const piece = document.createElement('div');
        piece.className = 'sandstorm-animation';
        piece.textContent = '🌪️';
        piece.style.left = x + 'px';
        piece.style.top = y + 'px';
        
        // 随机飞行方向
        const tx = (Math.random() - 0.5) * 1000;
        const ty = (Math.random() - 0.5) * 1000;
        piece.style.setProperty('--tx', tx + 'px');
        piece.style.setProperty('--ty', ty + 'px');
        
        document.getElementById('animationContainer').appendChild(piece);
        
        // 显示"丢进什刹海"消息
        setTimeout(() => {
            const message = document.createElement('div');
            message.className = 'lake-message';
            message.textContent = '💧 棋子被丢进了什刹海 💧';
            document.getElementById('animationContainer').appendChild(message);
            
            setTimeout(() => message.remove(), 2000);
        }, 500);
        
        setTimeout(() => piece.remove(), 2000);
    }
    
    // 【静如止水】跳过对方回合
    skillStillwater() {
        this.skipNextTurn = true;
        this.showMessage('对方下一回合将被跳过！');
        this.playSound('skill');
        
        // 创建水波纹效果
        this.createWaterEffect();
    }
    
    createWaterEffect() {
        const message = document.createElement('div');
        message.className = 'lake-message';
        message.textContent = '💧 静如止水 💧';
        message.style.background = 'rgba(100, 200, 255, 0.9)';
        document.getElementById('animationContainer').appendChild(message);
        setTimeout(() => message.remove(), 2000);
    }
    
    // 【力拔山兮】立即胜利
    skillMountain() {
        this.playSound('win');
        this.endGame(this.currentPlayer);
        
        const message = document.createElement('div');
        message.className = 'lake-message';
        message.textContent = '⚡ 力拔山兮气盖世 ⚡';
        message.style.background = 'rgba(255, 215, 0, 0.9)';
        document.getElementById('animationContainer').appendChild(message);
        setTimeout(() => message.remove(), 2000);
    }
    
    // 【东山再起】败局重置
    skillComeback() {
        // 检查是否处于劣势（对方有4子连线）
        const isLosingPosition = this.checkLosingPosition();
        
        if (isLosingPosition || this.moveHistory.length >= 20) {
            this.showMessage('东山再起！游戏重置！');
            this.playSound('skill');
            
            const message = document.createElement('div');
            message.className = 'lake-message';
            message.textContent = '🔥 东山再起 🔥';
            message.style.background = 'rgba(255, 100, 100, 0.9)';
            document.getElementById('animationContainer').appendChild(message);
            
            setTimeout(() => {
                this.initBoard();
                this.moveHistory = [];
                this.currentPlayer = 'black';
                this.gameOver = false;
                this.drawBoard();
                this.updateUI();
                message.remove();
            }, 2000);
        } else {
            this.showMessage('当前不是败局，无法使用东山再起！');
            this.skills.comeback.used = false;
            this.skillUsedThisTurn = false;
        }
    }
    
    checkLosingPosition() {
        const opponent = this.currentPlayer === 'black' ? 'white' : 'black';
        
        for (let i = 0; i < this.boardSize; i++) {
            for (let j = 0; j < this.boardSize; j++) {
                if (this.board[i][j] === opponent) {
                    if (this.checkNearWin(i, j, opponent)) {
                        return true;
                    }
                }
            }
        }
        return false;
    }
    
    checkNearWin(row, col, player) {
        const directions = [
            [[0, 1], [0, -1]],
            [[1, 0], [-1, 0]],
            [[1, 1], [-1, -1]],
            [[1, -1], [-1, 1]]
        ];
        
        for (let dir of directions) {
            let count = 1;
            for (let [dx, dy] of dir) {
                let newRow = row + dx;
                let newCol = col + dy;
                while (newRow >= 0 && newRow < this.boardSize && 
                       newCol >= 0 && newCol < this.boardSize && 
                       this.board[newRow][newCol] === player) {
                    count++;
                    newRow += dx;
                    newCol += dy;
                }
            }
            if (count >= 4) return true;
        }
        return false;
    }
    
    // 【两极反转】强制平局
    skillReverse() {
        this.playSound('skill');
        
        const message = document.createElement('div');
        message.className = 'lake-message';
        message.textContent = '🔄 你的棋面都变了 🔄';
        message.style.background = 'rgba(150, 100, 255, 0.9)';
        document.getElementById('animationContainer').appendChild(message);
        
        setTimeout(() => {
            this.endGame('draw');
            message.remove();
        }, 2000);
    }
    
    // UI更新
    updateUI() {
        // 更新当前玩家显示
        const playerPiece = document.getElementById('currentPlayerPiece');
        playerPiece.className = `piece ${this.currentPlayer}`;
        
        // 更新技能按钮状态
        Object.keys(this.skills).forEach(skillId => {
            const btn = document.getElementById(`skill-${skillId}`);
            const statusText = btn.querySelector('.skill-status');
            
            if (this.skills[skillId].used) {
                btn.classList.add('disabled');
                statusText.textContent = '已使用';
            } else {
                btn.classList.remove('disabled');
                statusText.textContent = '可用';
            }
        });
        
        // 更新悔棋按钮状态
        document.getElementById('undoBtn').disabled = this.moveHistory.length === 0 || this.gameOver;
    }
    
    addSkillLog(player, skill) {
        const logContent = document.getElementById('skillLogContent');
        const emptyLog = logContent.querySelector('.empty-log');
        if (emptyLog) emptyLog.remove();
        
        const entry = document.createElement('div');
        entry.className = 'log-entry';
        entry.innerHTML = `<span class="log-player">${player}方</span> 使用了 <span class="log-skill">${skill}</span>`;
        
        logContent.insertBefore(entry, logContent.firstChild);
    }
    
    undoMove() {
        if (this.moveHistory.length === 0 || this.gameOver) return;
        
        const lastMove = this.moveHistory.pop();
        this.board[lastMove.row][lastMove.col] = null;
        this.switchPlayer();
        this.drawBoard();
        this.updateUI();
        this.playSound('place');
    }
    
    resetGame() {
        this.initBoard();
        this.currentPlayer = 'black';
        this.gameOver = false;
        this.winner = null;
        this.moveHistory = [];
        this.skillUsedThisTurn = false;
        this.skipNextTurn = false;
        this.isSelectingPiece = false;
        this.currentSkill = null;
        
        // 重置技能
        Object.keys(this.skills).forEach(skillId => {
            this.skills[skillId].used = false;
            this.skills[skillId].player = null;
        });
        
        // 清空技能记录
        const logContent = document.getElementById('skillLogContent');
        logContent.innerHTML = '<p class="empty-log">暂无技能使用记录</p>';
        
        this.drawBoard();
        this.updateUI();
        this.hideGameOverModal();
        this.playSound('start');
    }
    
    endGame(winner) {
        this.gameOver = true;
        this.winner = winner;
        
        setTimeout(() => {
            this.showGameOverModal(winner);
        }, 500);
    }
    
    showGameOverModal(winner) {
        const modal = document.getElementById('gameOverModal');
        const title = document.getElementById('gameOverTitle');
        const message = document.getElementById('gameOverMessage');
        
        if (winner === 'draw') {
            title.textContent = '🤝 平局！';
            message.textContent = '双方棋艺相当，不分胜负！';
        } else {
            const winnerName = winner === 'black' ? '黑方' : '白方';
            title.textContent = `🎉 ${winnerName}获胜！`;
            message.textContent = `恭喜${winnerName}取得胜利！`;
            this.playSound('win');
        }
        
        modal.classList.add('show');
    }
    
    hideGameOverModal() {
        const modal = document.getElementById('gameOverModal');
        modal.classList.remove('show');
    }
    
    showMessage(text) {
        const message = document.createElement('div');
        message.className = 'lake-message';
        message.textContent = text;
        message.style.background = 'rgba(0, 0, 0, 0.8)';
        document.getElementById('animationContainer').appendChild(message);
        setTimeout(() => message.remove(), 2000);
    }
    
    // 音效系统（使用Web Audio API生成简单音效）
    playSound(type) {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            switch(type) {
                case 'place':
                    oscillator.frequency.value = 440;
                    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                    oscillator.start(audioContext.currentTime);
                    oscillator.stop(audioContext.currentTime + 0.1);
                    break;
                case 'skill':
                    oscillator.frequency.value = 880;
                    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                    oscillator.start(audioContext.currentTime);
                    oscillator.stop(audioContext.currentTime + 0.3);
                    break;
                case 'win':
                    oscillator.frequency.value = 660;
                    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
                    oscillator.start(audioContext.currentTime);
                    oscillator.stop(audioContext.currentTime + 0.5);
                    break;
                case 'remove':
                    oscillator.frequency.value = 220;
                    gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                    oscillator.start(audioContext.currentTime);
                    oscillator.stop(audioContext.currentTime + 0.2);
                    break;
                case 'skip':
                    oscillator.frequency.value = 330;
                    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
                    oscillator.start(audioContext.currentTime);
                    oscillator.stop(audioContext.currentTime + 0.15);
                    break;
                case 'start':
                    oscillator.frequency.value = 523;
                    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                    oscillator.start(audioContext.currentTime);
                    oscillator.stop(audioContext.currentTime + 0.2);
                    break;
            }
        } catch (e) {
            // 音效播放失败时静默处理
            console.log('Audio playback failed:', e);
        }
    }
}

// ==================== 启动界面和音乐控制系统 ====================

// 背景音乐控制类
class MusicController {
    constructor() {
        this.music = document.getElementById('backgroundMusic');
        this.toggleBtn = document.getElementById('musicToggle');
        this.isPlaying = false;
        this.music.volume = 0.4; // 设置音量为0.4（适中）
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        if (this.toggleBtn) {
            this.toggleBtn.addEventListener('click', () => this.toggle());
        }
    }
    
    play() {
        if (this.music && !this.isPlaying) {
            // 使用Promise处理自动播放策略
            const playPromise = this.music.play();
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    this.isPlaying = true;
                    this.updateButton();
                }).catch((error) => {
                    console.log('自动播放被阻止，需要用户交互:', error);
                    // 如果自动播放失败，等待用户点击按钮
                    this.isPlaying = false;
                    this.updateButton();
                });
            }
        }
    }
    
    pause() {
        if (this.music && this.isPlaying) {
            this.music.pause();
            this.isPlaying = false;
            this.updateButton();
        }
    }
    
    toggle() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }
    
    updateButton() {
        if (this.toggleBtn) {
            if (this.isPlaying) {
                this.toggleBtn.textContent = '🔊';
                this.toggleBtn.classList.remove('paused');
                this.toggleBtn.title = '暂停音乐';
            } else {
                this.toggleBtn.textContent = '🔇';
                this.toggleBtn.classList.add('paused');
                this.toggleBtn.title = '播放音乐';
            }
        }
    }
}

// 启动界面管理类
class StartScreen {
    constructor(onStartGame) {
        this.startScreen = document.getElementById('startScreen');
        this.gameContainer = document.getElementById('gameContainer');
        this.startBtn = document.getElementById('startGameBtn');
        this.onStartGame = onStartGame;
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        if (this.startBtn) {
            this.startBtn.addEventListener('click', () => this.startGame());
        }
    }
    
    startGame() {
        // 淡出启动界面
        this.startScreen.style.animation = 'fadeOut 0.5s ease-out';
        
        setTimeout(() => {
            this.startScreen.style.display = 'none';
            this.gameContainer.style.display = 'block';
            this.gameContainer.style.animation = 'fadeInScale 0.6s ease-out';
            
            // 回调函数：初始化游戏和播放音乐
            if (this.onStartGame) {
                this.onStartGame();
            }
        }, 500);
    }
}

// 添加淡出动画
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.95);
        }
    }
`;
document.head.appendChild(fadeOutStyle);

// 初始化游戏
let game;
let musicController;
let startScreen;

window.addEventListener('DOMContentLoaded', () => {
    // 初始化音乐控制器
    musicController = new MusicController();
    
    // 初始化启动界面
    startScreen = new StartScreen(() => {
        // 游戏开始时的回调
        game = new GomokuGame();
        
        // 开始播放背景音乐
        setTimeout(() => {
            musicController.play();
        }, 300);
    });
});

