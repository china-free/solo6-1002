var App = (function() {
    function init() {
        AudioSystem.init();
        
        GameState.initLevel(0);
        
        DragDropSystem.init();
        TypeTrayComponent.init();
        TypeCaseComponent.init();
        ManuscriptComponent.init();
        ProofSheetComponent.init();
        PressButtonComponent.init();
        
        setupControls();
        
        updateUI();
        
        GameState.subscribe(function(state) {
            updateUI();
        });
    }

    function setupControls() {
        var clearBtn = document.getElementById('clearBtn');
        if (clearBtn) {
            clearBtn.addEventListener('click', function() {
                showConfirmModal(
                    '清空字盘',
                    '确定要清空字盘吗？所有铅字将退回铅字库。',
                    '全部清空',
                    function() {
                        GameState.clearTray();
                        AudioSystem.playTypeClash();
                    }
                );
            });
        }
        
        var hintBtn = document.getElementById('hintBtn');
        if (hintBtn) {
            hintBtn.addEventListener('click', function() {
                var hint = ManuscriptComponent.showHint();
                if (hint) {
                    showHintModal(hint);
                }
            });
        }
        
        var soundBtn = document.getElementById('soundBtn');
        if (soundBtn) {
            soundBtn.addEventListener('click', function() {
                var enabled = GameState.toggleSound();
                AudioSystem.setVolume(enabled ? 0.3 : 0);
                updateSoundButton(enabled);
            });
        }
        
        var prevBtn = document.getElementById('prevLevel');
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                GameState.prevLevel();
            });
        }
        
        var nextBtn = document.getElementById('nextLevel');
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                GameState.nextLevel();
            });
        }
        
        var trashZone = document.getElementById('trashZone');
        if (trashZone) {
            trashZone.addEventListener('dragover', function(e) {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                trashZone.classList.add('drag-over');
            });
            
            trashZone.addEventListener('dragleave', function(e) {
                if (!trashZone.contains(e.relatedTarget)) {
                    trashZone.classList.remove('drag-over');
                }
            });
            
            trashZone.addEventListener('drop', function(e) {
                e.preventDefault();
                trashZone.classList.remove('drag-over');
                
                var char = e.dataTransfer.getData('text/plain');
                
                var sourceBlock = e.target.closest('.type-block');
                if (sourceBlock && sourceBlock.dataset.source === 'tray') {
                    var row = parseInt(sourceBlock.dataset.sourceRow);
                    var col = parseInt(sourceBlock.dataset.sourceCol);
                    
                    if (GameState.removeType(row, col)) {
                        AudioSystem.playTypeClash();
                    }
                }
            });
        }
        
        var modalOverlay = document.getElementById('modalOverlay');
        if (modalOverlay) {
            modalOverlay.addEventListener('click', function(e) {
                if (e.target === modalOverlay) {
                    modalOverlay.classList.remove('visible');
                }
            });
        }
        
        document.addEventListener('keydown', handleKeyDown);
    }

    function handleKeyDown(e) {
        if (e.key === 'Escape') {
            var modalOverlay = document.getElementById('modalOverlay');
            if (modalOverlay && modalOverlay.classList.contains('visible')) {
                modalOverlay.classList.remove('visible');
            }
        }
        
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            var pressBtn = document.getElementById('pressButton');
            if (pressBtn && !pressBtn.disabled) {
                pressBtn.click();
            }
        }
        
        if (e.key === 'ArrowLeft') {
            var prevBtn = document.getElementById('prevLevel');
            if (prevBtn && !prevBtn.disabled) {
                prevBtn.click();
            }
        }
        
        if (e.key === 'ArrowRight') {
            var nextBtn = document.getElementById('nextLevel');
            if (nextBtn && !nextBtn.disabled) {
                nextBtn.click();
            }
        }
    }

    function updateUI() {
        var state = GameState.getState();
        var level = GameState.getCurrentLevel();
        
        var levelEl = document.getElementById('currentLevel');
        if (levelEl) {
            levelEl.textContent = state.currentLevel + 1;
        }
        
        var scoreEl = document.getElementById('scoreValue');
        if (scoreEl) {
            scoreEl.textContent = state.score;
        }
        
        var prevBtn = document.getElementById('prevLevel');
        if (prevBtn) {
            prevBtn.disabled = state.currentLevel <= 0;
        }
        
        var nextBtn = document.getElementById('nextLevel');
        if (nextBtn) {
            nextBtn.disabled = state.currentLevel >= LEVELS.length - 1;
        }
        
        updateSoundButton(state.soundEnabled);
    }

    function updateSoundButton(enabled) {
        var soundBtn = document.getElementById('soundBtn');
        if (soundBtn) {
            soundBtn.style.opacity = enabled ? '1' : '0.5';
        }
    }

    function showHintModal(hint) {
        var modal = document.getElementById('modalOverlay');
        var title = document.getElementById('modalTitle');
        var text = document.getElementById('modalText');
        var btn = document.getElementById('modalBtn');
        var btnContainer = btn.parentElement;
        
        var cancelBtn = document.getElementById('modalCancelBtn');
        if (cancelBtn) {
            cancelBtn.style.display = 'none';
        }
        
        title.textContent = '提示';
        text.textContent = hint;
        btn.textContent = '知道了';
        btn.onclick = function() {
            modal.classList.remove('visible');
        };
        
        modal.classList.add('visible');
    }
    
    function showConfirmModal(title, message, confirmText, onConfirm) {
        var modal = document.getElementById('modalOverlay');
        var titleEl = document.getElementById('modalTitle');
        var textEl = document.getElementById('modalText');
        var confirmBtn = document.getElementById('modalBtn');
        var cancelBtn = document.getElementById('modalCancelBtn');
        
        if (!cancelBtn) {
            cancelBtn = document.createElement('button');
            cancelBtn.id = 'modalCancelBtn';
            cancelBtn.className = 'modal-btn cancel-btn';
            confirmBtn.parentNode.insertBefore(cancelBtn, confirmBtn);
        }
        
        titleEl.textContent = title;
        textEl.textContent = message;
        confirmBtn.textContent = confirmText;
        cancelBtn.textContent = '取消';
        cancelBtn.style.display = 'inline-block';
        
        confirmBtn.onclick = function() {
            modal.classList.remove('visible');
            if (onConfirm) onConfirm();
        };
        
        cancelBtn.onclick = function() {
            modal.classList.remove('visible');
        };
        
        modal.classList.add('visible');
    }

    document.addEventListener('DOMContentLoaded', init);

    return {
        init: init
    };
})();
