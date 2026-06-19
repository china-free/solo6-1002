var TypeBlockComponent = (function() {
    function createTypeBlock(char, options) {
        options = options || {};
        var inCase = options.inCase || false;
        var mirrored = options.mirrored !== false;
        
        var block = document.createElement('div');
        block.className = 'type-block';
        if (inCase) block.classList.add('in-case');
        if (mirrored) block.classList.add('mirrored');
        block.setAttribute('draggable', 'true');
        block.dataset.char = char;
        
        var charSpan = document.createElement('span');
        charSpan.className = 'type-char';
        
        if (char === ' ') {
            charSpan.innerHTML = '&nbsp;';
            block.classList.add('space-block');
            charSpan.classList.add('space-char');
        } else {
            charSpan.textContent = char;
        }
        
        block.appendChild(charSpan);
        
        block.addEventListener('dragstart', handleDragStart);
        block.addEventListener('dragend', handleDragEnd);
        
        return block;
    }

    function handleDragStart(e) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', e.target.dataset.char || e.target.closest('.type-block').dataset.char);
        
        var block = e.target.closest('.type-block');
        block.classList.add('dragging');
        
        var ghost = document.getElementById('dragGhost');
        ghost.innerHTML = '';
        var ghostBlock = block.cloneNode(true);
        ghostBlock.classList.remove('dragging');
        ghost.appendChild(ghostBlock);
        ghost.classList.add('visible');
        
        e.dataTransfer.setDragImage(ghost, 18, 22);
        
        AudioSystem.playTypeClick();
    }

    function handleDragEnd(e) {
        var block = e.target.closest('.type-block');
        if (block) {
            block.classList.remove('dragging');
        }
        
        var ghost = document.getElementById('dragGhost');
        ghost.classList.remove('visible');
        
        document.querySelectorAll('.drag-over').forEach(function(el) {
            el.classList.remove('drag-over');
        });
    }

    function animatePlacement(block) {
        block.classList.add('placed');
        setTimeout(function() {
            block.classList.remove('placed');
        }, 300);
    }

    return {
        create: createTypeBlock,
        animatePlacement: animatePlacement
    };
})();

var DragDropSystem = (function() {
    var dragData = {
        char: null,
        source: null,
        sourceRow: null,
        sourceCol: null
    };

    function init() {
        document.addEventListener('dragover', function(e) {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
        });

        document.addEventListener('dragenter', handleDragEnter);
        document.addEventListener('dragleave', handleDragLeave);
        document.addEventListener('drop', handleDrop);
        
        document.addEventListener('mousemove', updateGhostPosition);
    }

    function handleDragEnter(e) {
        var target = e.target.closest('.tray-cell');
        if (target && !target.querySelector('.type-block')) {
            target.classList.add('drag-over');
        }
        
        var trash = e.target.closest('.trash-zone');
        if (trash) {
            trash.classList.add('drag-over');
        }
    }

    function handleDragLeave(e) {
        var target = e.target.closest('.tray-cell');
        if (target) {
            var relatedTarget = e.relatedTarget;
            if (!target.contains(relatedTarget)) {
                target.classList.remove('drag-over');
            }
        }
        
        var trash = e.target.closest('.trash-zone');
        if (trash) {
            var relatedTarget = e.relatedTarget;
            if (!trash.contains(relatedTarget)) {
                trash.classList.remove('drag-over');
            }
        }
    }

    function handleDrop(e) {
        e.preventDefault();
        
        var char = e.dataTransfer.getData('text/plain');
        if (!char) return;
        
        document.querySelectorAll('.drag-over').forEach(function(el) {
            el.classList.remove('drag-over');
        });
        
        var trayCell = e.target.closest('.tray-cell');
        if (trayCell) {
            handleTrayDrop(trayCell, char, e);
            return;
        }
        
        var trashZone = e.target.closest('.trash-zone');
        if (trashZone) {
            handleTrashDrop(e);
            return;
        }
        
        var typeCaseCell = e.target.closest('.type-block-wrapper');
        if (typeCaseCell) {
            return;
        }
    }

    function handleTrayDrop(cell, char, e) {
        var row = parseInt(cell.dataset.row);
        var col = parseInt(cell.dataset.col);
        
        var sourceBlock = e.target.closest('.type-block');
        var isFromTray = sourceBlock && sourceBlock.closest('.tray-cell');
        
        if (isFromTray) {
            var sourceCell = sourceBlock.closest('.tray-cell');
            var fromRow = parseInt(sourceCell.dataset.row);
            var fromCol = parseInt(sourceCell.dataset.col);
            
            if (GameState.moveType(fromRow, fromCol, row, col)) {
                AudioSystem.playTypePlace();
                TypeTrayComponent.render();
            } else {
                cell.classList.add('shake');
                setTimeout(function() {
                    cell.classList.remove('shake');
                }, 300);
                AudioSystem.playError();
            }
        } else {
            if (GameLogic.canPlaceChar(GameState.getState().inventory, char)) {
                if (GameState.placeType(row, col, char)) {
                    AudioSystem.playTypePlace();
                    TypeTrayComponent.render();
                    TypeCaseComponent.render();
                }
            } else {
                cell.classList.add('shake');
                setTimeout(function() {
                    cell.classList.remove('shake');
                }, 300);
                AudioSystem.playError();
            }
        }
    }

    function handleTrashDrop(e) {
        var sourceBlock = e.target.closest('.type-block');
        if (!sourceBlock) return;
        
        var sourceCell = sourceBlock.closest('.tray-cell');
        if (sourceCell) {
            var row = parseInt(sourceCell.dataset.row);
            var col = parseInt(sourceCell.dataset.col);
            
            if (GameState.removeType(row, col)) {
                AudioSystem.playTypeClash();
                TypeTrayComponent.render();
                TypeCaseComponent.render();
            }
        }
    }

    function updateGhostPosition(e) {
        var ghost = document.getElementById('dragGhost');
        if (ghost.classList.contains('visible')) {
            ghost.style.left = (e.clientX + 10) + 'px';
            ghost.style.top = (e.clientY + 10) + 'px';
        }
    }

    return {
        init: init,
        dragData: dragData
    };
})();
