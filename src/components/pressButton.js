var PressButtonComponent = (function() {
    var button = null;
    var isPressing = false;

    function init() {
        button = document.getElementById('pressButton');
        if (!button) return;
        
        button.addEventListener('click', handlePress);
        button.addEventListener('mousedown', handleMouseDown);
        button.addEventListener('mouseup', handleMouseUp);
        button.addEventListener('mouseleave', handleMouseUp);
    }

    function handlePress(e) {
        if (isPressing) return;
        
        isPressing = true;
        button.classList.add('pressing');
        
        AudioSystem.playPressDown();
        
        setTimeout(function() {
            var result = GameState.pressProof();
            
            AudioSystem.playPressUp();
            
            setTimeout(function() {
                button.classList.remove('pressing');
                button.classList.add('releasing');
                
                setTimeout(function() {
                    button.classList.remove('releasing');
                    isPressing = false;
                }, 300);
            }, 200);
            
            if (result.isCorrect) {
                setTimeout(function() {
                    showSuccessModal();
                }, 1000);
            }
        }, 500);
    }

    function handleMouseDown(e) {
        if (!isPressing) {
            button.style.transform = 'translateY(2px)';
        }
    }

    function handleMouseUp(e) {
        if (!isPressing) {
            button.style.transform = '';
        }
    }

    function showSuccessModal() {
        var state = GameState.getState();
        var level = GameState.getCurrentLevel();
        var levelScore = GameLogic.calculateScore(state.currentLevel + 1, state.attempts, 0);
        
        var modal = document.getElementById('modalOverlay');
        var title = document.getElementById('modalTitle');
        var text = document.getElementById('modalText');
        var btn = document.getElementById('modalBtn');
        
        title.textContent = '恭喜！排版完成';
        text.innerHTML = 
            '你成功完成了《' + level.title + '》的排版！<br><br>' +
            '尝试次数：' + state.attempts + ' 次<br>' +
            '本关得分：<strong>' + levelScore + '</strong><br>' +
            '累计酬劳：<strong>' + state.score + '</strong>';
        
        if (state.currentLevel < LEVELS.length - 1) {
            btn.textContent = '进入下一版';
            btn.onclick = function() {
                modal.classList.remove('visible');
                GameState.nextLevel();
            };
        } else {
            btn.textContent = '重新开始';
            btn.onclick = function() {
                modal.classList.remove('visible');
                GameState.initLevel(0);
            };
        }
        
        modal.classList.add('visible');
    }

    function setEnabled(enabled) {
        if (button) {
            button.disabled = !enabled;
            button.style.opacity = enabled ? '1' : '0.5';
            button.style.cursor = enabled ? 'pointer' : 'not-allowed';
        }
    }

    return {
        init: init,
        setEnabled: setEnabled
    };
})();
