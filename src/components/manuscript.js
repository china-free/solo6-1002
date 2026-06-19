var ManuscriptComponent = (function() {
    var textElement = null;
    var paperElement = null;

    function init() {
        textElement = document.getElementById('manuscriptText');
        paperElement = document.getElementById('manuscriptPaper');
        
        if (!textElement || !paperElement) return;
        
        render();
        
        GameState.subscribe(function(state) {
            render();
        });
    }

    function render() {
        if (!textElement) return;
        
        var level = GameState.getCurrentLevel();
        if (!level) return;
        
        textElement.innerHTML = formatManuscriptText(level.manuscript);
    }

    function formatManuscriptText(text) {
        var lines = text.split('\n');
        var html = '';
        
        lines.forEach(function(line, index) {
            var formatted = line
                .replace(/ /g, '&nbsp;');
            
            html += '<div class="manuscript-line">' + formatted + '</div>';
        });
        
        return html;
    }

    function shake() {
        if (paperElement) {
            paperElement.style.animation = 'shake 0.3s ease';
            setTimeout(function() {
                paperElement.style.animation = '';
            }, 300);
        }
    }

    function showHint() {
        var level = GameState.getCurrentLevel();
        if (!level) return '';
        return level.hint || '';
    }

    return {
        init: init,
        render: render,
        shake: shake,
        showHint: showHint
    };
})();
