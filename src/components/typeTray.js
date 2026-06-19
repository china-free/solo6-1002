var TypeTrayComponent = (function() {
    var trayElement = null;

    function init() {
        trayElement = document.getElementById('typeTray');
        if (!trayElement) return;
        
        render();
        
        GameState.subscribe(function(state) {
            render();
        });
    }

    function render() {
        if (!trayElement) return;
        
        var state = GameState.getState();
        var tray = state.tray;
        
        if (!tray || tray.length === 0) return;
        
        var rows = tray.length;
        var cols = tray[0].length;
        
        trayElement.style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)';
        trayElement.style.gridTemplateRows = 'repeat(' + rows + ', 1fr)';
        
        trayElement.innerHTML = '';
        
        for (var r = 0; r < rows; r++) {
            for (var c = 0; c < cols; c++) {
                var cell = document.createElement('div');
                cell.className = 'tray-cell';
                cell.dataset.row = r;
                cell.dataset.col = c;
                
                var cellData = tray[r][c];
                if (cellData.typeBlock) {
                    cell.classList.add('has-type');
                    var typeBlock = TypeBlockComponent.create(cellData.typeBlock.char, {
                        mirrored: cellData.typeBlock.mirrored !== false
                    });
                    typeBlock.dataset.sourceRow = r;
                    typeBlock.dataset.sourceCol = c;
                    typeBlock.dataset.source = 'tray';
                    cell.appendChild(typeBlock);
                }
                
                cell.addEventListener('dragover', handleDragOver);
                cell.addEventListener('drop', handleDrop);
                cell.addEventListener('dblclick', handleDoubleClick);
                
                trayElement.appendChild(cell);
            }
        }
    }

    function handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        
        var cell = e.currentTarget;
        if (!cell.querySelector('.type-block')) {
            cell.classList.add('drag-over');
        }
    }

    function handleDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        
        var cell = e.currentTarget;
        cell.classList.remove('drag-over');
        
        var char = e.dataTransfer.getData('text/plain');
        if (!char) return;
        
        var row = parseInt(cell.dataset.row);
        var col = parseInt(cell.dataset.col);
        
        var sourceTypeBlock = e.target.closest('.type-block');
        if (sourceTypeBlock && sourceTypeBlock.dataset.source === 'tray') {
            var sourceRow = parseInt(sourceTypeBlock.dataset.sourceRow);
            var sourceCol = parseInt(sourceTypeBlock.dataset.sourceCol);
            
            if (sourceRow === row && sourceCol === col) {
                return;
            }
            
            if (GameState.moveType(sourceRow, sourceCol, row, col)) {
                AudioSystem.playTypePlace();
                render();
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
                    render();
                    TypeCaseComponent.render();
                    
                    setTimeout(function() {
                        var newBlock = cell.querySelector('.type-block');
                        if (newBlock) {
                            TypeBlockComponent.animatePlacement(newBlock);
                        }
                    }, 10);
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

    function handleDoubleClick(e) {
        var cell = e.currentTarget;
        var typeBlock = cell.querySelector('.type-block');
        
        if (typeBlock) {
            var row = parseInt(cell.dataset.row);
            var col = parseInt(cell.dataset.col);
            
            if (GameState.removeType(row, col)) {
                AudioSystem.playTypeClash();
                render();
                TypeCaseComponent.render();
            }
        }
    }

    function getElement() {
        return trayElement;
    }

    return {
        init: init,
        render: render,
        getElement: getElement
    };
})();
