var GameLogic = (function() {
    function createTray(rows, cols) {
        var tray = [];
        for (var r = 0; r < rows; r++) {
            var row = [];
            for (var c = 0; c < cols; c++) {
                row.push({
                    row: r,
                    col: c,
                    typeBlock: null
                });
            }
            tray.push(row);
        }
        return tray;
    }

    function cloneInventory(inventory) {
        var cloned = {};
        for (var key in inventory) {
            if (inventory.hasOwnProperty(key)) {
                cloned[key] = inventory[key];
            }
        }
        return cloned;
    }

    function getTextFromTray(tray) {
        var lines = [];
        for (var r = 0; r < tray.length; r++) {
            var line = '';
            var hasContent = false;
            for (var c = 0; c < tray[r].length; c++) {
                var cell = tray[r][c];
                if (cell.typeBlock) {
                    line += cell.typeBlock.char;
                    hasContent = true;
                } else {
                    line += ' ';
                }
            }
            if (hasContent || lines.length > 0) {
                lines.push(line.replace(/\s+$/, ''));
            }
        }
        return lines.join('\n');
    }

    function compareTexts(playerText, correctText) {
        var errors = [];
        var playerLines = playerText.split('\n');
        var correctLines = correctText.split('\n');
        
        var playerFlat = playerLines.join(' ');
        var correctFlat = correctLines.join(' ');
        
        var maxLen = Math.max(playerFlat.length, correctFlat.length);
        
        for (var i = 0; i < maxLen; i++) {
            var pChar = i < playerFlat.length ? playerFlat[i] : ' ';
            var cChar = i < correctFlat.length ? correctFlat[i] : ' ';
            
            if (pChar !== cChar) {
                errors.push(i);
            }
        }
        
        return {
            isCorrect: errors.length === 0,
            errors: errors,
            playerText: playerFlat,
            correctText: correctFlat
        };
    }

    function canPlaceChar(inventory, char) {
        return inventory.hasOwnProperty(char) && inventory[char] > 0;
    }

    function placeChar(tray, row, col, char, inventory) {
        if (!canPlaceChar(inventory, char)) {
            return false;
        }
        
        if (row < 0 || row >= tray.length || col < 0 || col >= tray[0].length) {
            return false;
        }
        
        var cell = tray[row][col];
        if (cell.typeBlock) {
            return false;
        }
        
        cell.typeBlock = {
            id: 'type_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            char: char,
            mirrored: true
        };
        
        inventory[char]--;
        
        return true;
    }

    function removeChar(tray, row, col, inventory) {
        if (row < 0 || row >= tray.length || col < 0 || col >= tray[0].length) {
            return null;
        }
        
        var cell = tray[row][col];
        if (!cell.typeBlock) {
            return null;
        }
        
        var char = cell.typeBlock.char;
        cell.typeBlock = null;
        
        if (inventory.hasOwnProperty(char)) {
            inventory[char]++;
        } else {
            inventory[char] = 1;
        }
        
        return char;
    }

    function moveChar(tray, fromRow, fromCol, toRow, toCol) {
        if (fromRow < 0 || fromRow >= tray.length || fromCol < 0 || fromCol >= tray[0].length) {
            return false;
        }
        if (toRow < 0 || toRow >= tray.length || toCol < 0 || toCol >= tray[0].length) {
            return false;
        }
        
        var fromCell = tray[fromRow][fromCol];
        var toCell = tray[toRow][toCol];
        
        if (!fromCell.typeBlock) {
            return false;
        }
        
        if (toCell.typeBlock) {
            return false;
        }
        
        toCell.typeBlock = fromCell.typeBlock;
        fromCell.typeBlock = null;
        
        return true;
    }

    function clearTray(tray, inventory) {
        for (var r = 0; r < tray.length; r++) {
            for (var c = 0; c < tray[r].length; c++) {
                var cell = tray[r][c];
                if (cell.typeBlock) {
                    var char = cell.typeBlock.char;
                    if (inventory.hasOwnProperty(char)) {
                        inventory[char]++;
                    }
                    cell.typeBlock = null;
                }
            }
        }
    }

    function findEmptyCell(tray) {
        for (var r = 0; r < tray.length; r++) {
            for (var c = 0; c < tray[r].length; c++) {
                if (!tray[r][c].typeBlock) {
                    return { row: r, col: c };
                }
            }
        }
        return null;
    }

    function getMirrorSubstitutions(char) {
        var substitutions = {
            'e': ['ə', 'ɘ'],
            'a': ['ɐ', '∀'],
            'b': ['d', 'q'],
            'd': ['b', 'p'],
            'p': ['q', 'd'],
            'q': ['p', 'b'],
            'n': ['u', '∩'],
            'u': ['n', '∪'],
            's': ['s', 'ꙅ'],
            'z': ['z', 'ƨ'],
            'c': ['c', 'ɔ'],
            'h': ['y', 'ɥ'],
            'y': ['h', 'ʎ'],
            'm': ['w', 'ɯ'],
            'w': ['m', 'ʍ'],
            'l': ['l', 'ʅ'],
            't': ['t', 'ƚ'],
            'f': ['f', 'ɟ'],
            'g': ['g', 'ɓ']
        };
        return substitutions[char] || [];
    }

    function calculateScore(level, attempts, errors) {
        var baseScore = 100 * level;
        var attemptPenalty = attempts * 10;
        var errorPenalty = errors * 5;
        var score = Math.max(0, baseScore - attemptPenalty - errorPenalty);
        return Math.round(score);
    }

    function getCharCategory(char) {
        if (/^[A-Z]$/.test(char)) {
            return 'upper';
        } else if (/^[a-z]$/.test(char)) {
            return 'lower';
        } else {
            return 'punct';
        }
    }

    return {
        createTray: createTray,
        cloneInventory: cloneInventory,
        getTextFromTray: getTextFromTray,
        compareTexts: compareTexts,
        canPlaceChar: canPlaceChar,
        placeChar: placeChar,
        removeChar: removeChar,
        moveChar: moveChar,
        clearTray: clearTray,
        findEmptyCell: findEmptyCell,
        getMirrorSubstitutions: getMirrorSubstitutions,
        calculateScore: calculateScore,
        getCharCategory: getCharCategory
    };
})();
