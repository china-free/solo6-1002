var ProofSheetComponent = (function() {
    var proofPaper = null;
    var proofText = null;
    var proofResult = null;
    var proofSection = null;

    function init() {
        proofPaper = document.getElementById('proofPaper');
        proofText = document.getElementById('proofText');
        proofResult = document.getElementById('proofResult');
        proofSection = document.getElementById('proofSection');
        
        if (!proofPaper || !proofText) return;
        
        hideProof();
        
        GameState.subscribe(function(state) {
            if (state.isProofVisible && state.proofResult) {
                showProof(state.proofResult);
            } else {
                hideProof();
            }
        });
    }

    function showProof(result) {
        if (!proofPaper || !proofText || !proofResult) return;
        
        proofPaper.classList.remove('unrolling');
        proofText.classList.remove('ink-spread');
        
        void proofPaper.offsetWidth;
        
        proofPaper.classList.add('unrolling');
        proofText.classList.add('ink-spread');
        
        renderProofText(result);
        
        if (result.isCorrect) {
            proofResult.textContent = '完美！排版正确无误';
            proofResult.className = 'proof-result success';
            AudioSystem.playSuccess();
        } else {
            var errorCount = result.errors.length;
            proofResult.textContent = '发现 ' + errorCount + ' 处错误，请修正';
            proofResult.className = 'proof-result failure';
            AudioSystem.playError();
        }
        
        setTimeout(function() {
            animateInkSpread();
        }, 200);
        
        AudioSystem.playPaperRustle();
    }

    function hideProof() {
        if (proofText) {
            proofText.innerHTML = '<span class="proof-placeholder">排版完成后<br>点击「压印」查看校样</span>';
        }
        if (proofResult) {
            proofResult.textContent = '';
            proofResult.className = 'proof-result';
        }
    }

    function renderProofText(result) {
        if (!proofText) return;
        
        var playerText = result.playerText || '';
        var errors = result.errors || [];
        var errorSet = {};
        
        errors.forEach(function(index) {
            errorSet[index] = true;
        });
        
        var html = '';
        for (var i = 0; i < playerText.length; i++) {
            var char = playerText[i];
            var isError = errorSet[i];
            var className = 'char';
            
            if (char === ' ') {
                className += ' empty-slot';
                char = '\u00A0';
            } else if (isError) {
                className += ' error';
            } else {
                className += ' correct';
            }
            
            html += '<span class="' + className + '" data-index="' + i + '">' + escapeHtml(char) + '</span>';
        }
        
        proofText.innerHTML = html;
    }

    function animateInkSpread() {
        if (!proofText) return;
        
        var chars = proofText.querySelectorAll('.char');
        var delay = 0;
        
        chars.forEach(function(charEl, index) {
            setTimeout(function() {
                charEl.classList.add('revealed');
            }, delay);
            delay += 30 + Math.random() * 20;
        });
    }

    function escapeHtml(text) {
        var div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function isVisible() {
        return GameState.getState().isProofVisible;
    }

    return {
        init: init,
        showProof: showProof,
        hideProof: hideProof,
        isVisible: isVisible
    };
})();
