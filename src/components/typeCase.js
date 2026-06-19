var TypeCaseComponent = (function() {
    var upperContainer = null;
    var lowerContainer = null;
    var punctContainer = null;

    function init() {
        upperContainer = document.getElementById('upperCaseBlocks');
        lowerContainer = document.getElementById('lowerCaseBlocks');
        punctContainer = document.getElementById('punctBlocks');
        
        if (!upperContainer || !lowerContainer || !punctContainer) return;
        
        render();
        
        GameState.subscribe(function(state) {
            render();
        });
    }

    function render() {
        if (!upperContainer || !lowerContainer || !punctContainer) return;
        
        var state = GameState.getState();
        var inventory = state.inventory;
        
        var upperChars = [];
        var lowerChars = [];
        var punctChars = [];
        
        for (var char in inventory) {
            if (inventory.hasOwnProperty(char)) {
                var category = GameLogic.getCharCategory(char);
                if (category === 'upper') {
                    upperChars.push(char);
                } else if (category === 'lower') {
                    lowerChars.push(char);
                } else {
                    punctChars.push(char);
                }
            }
        }
        
        upperChars.sort();
        lowerChars.sort();
        punctChars.sort();
        
        renderRow(upperContainer, upperChars, inventory);
        renderRow(lowerContainer, lowerChars, inventory);
        renderRow(punctContainer, punctChars, inventory);
    }

    function renderRow(container, chars, inventory) {
        container.innerHTML = '';
        
        chars.forEach(function(char) {
            var count = inventory[char] || 0;
            
            var wrapper = document.createElement('div');
            wrapper.className = 'type-block-wrapper';
            if (count <= 0) {
                wrapper.classList.add('empty');
            }
            
            var typeBlock = TypeBlockComponent.create(char, {
                inCase: true,
                mirrored: true
            });
            typeBlock.dataset.source = 'case';
            
            if (count <= 0) {
                typeBlock.setAttribute('draggable', 'false');
                typeBlock.style.cursor = 'not-allowed';
            }
            
            var countBadge = document.createElement('span');
            countBadge.className = 'type-count';
            countBadge.textContent = count;
            
            wrapper.appendChild(typeBlock);
            wrapper.appendChild(countBadge);
            
            wrapper.addEventListener('dragstart', function(e) {
                if (count <= 0) {
                    e.preventDefault();
                    return;
                }
            });
            
            wrapper.addEventListener('click', function() {
                if (count <= 0) return;
                handleQuickPlace(char);
            });
            
            container.appendChild(wrapper);
        });
    }

    function handleQuickPlace(char) {
        var state = GameState.getState();
        if (!GameLogic.canPlaceChar(state.inventory, char)) {
            return;
        }
        
        var emptyCell = GameLogic.findEmptyCell(state.tray);
        if (emptyCell) {
            if (GameState.placeType(emptyCell.row, emptyCell.col, char)) {
                AudioSystem.playTypePlace();
                TypeTrayComponent.render();
                render();
            }
        } else {
            AudioSystem.playError();
        }
    }

    function highlightChar(char) {
        var allWrappers = document.querySelectorAll('.type-block-wrapper');
        allWrappers.forEach(function(wrapper) {
            wrapper.classList.remove('highlight');
        });
        
        if (char) {
            var blocks = document.querySelectorAll('.type-block[data-char="' + char + '"]');
            blocks.forEach(function(block) {
                var wrapper = block.closest('.type-block-wrapper');
                if (wrapper) {
                    wrapper.classList.add('highlight');
                }
            });
        }
    }

    return {
        init: init,
        render: render,
        highlightChar: highlightChar
    };
})();
