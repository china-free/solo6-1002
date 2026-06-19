var GameState = (function() {
    var state = {
        currentLevel: 0,
        tray: [],
        inventory: {},
        score: 0,
        attempts: 0,
        isProofVisible: false,
        proofResult: null,
        soundEnabled: true,
        isComplete: false
    };

    var listeners = [];

    function subscribe(listener) {
        listeners.push(listener);
        return function() {
            var index = listeners.indexOf(listener);
            if (index > -1) {
                listeners.splice(index, 1);
            }
        };
    }

    function notify() {
        listeners.forEach(function(listener) {
            try {
                listener(state);
            } catch (e) {
                console.error('Listener error:', e);
            }
        });
    }

    function initLevel(levelIndex) {
        var level = LEVELS[levelIndex];
        if (!level) return false;

        state.currentLevel = levelIndex;
        state.tray = GameLogic.createTray(level.rows, level.cols);
        state.inventory = GameLogic.cloneInventory(level.inventory);
        state.attempts = 0;
        state.isProofVisible = false;
        state.proofResult = null;
        state.isComplete = false;

        notify();
        return true;
    }

    function getCurrentLevel() {
        return LEVELS[state.currentLevel];
    }

    function placeType(row, col, char) {
        var result = GameLogic.placeChar(state.tray, row, col, char, state.inventory);
        if (result) {
            notify();
        }
        return result;
    }

    function removeType(row, col) {
        var result = GameLogic.removeChar(state.tray, row, col, state.inventory);
        if (result !== null) {
            notify();
        }
        return result;
    }

    function moveType(fromRow, fromCol, toRow, toCol) {
        var result = GameLogic.moveChar(state.tray, fromRow, fromCol, toRow, toCol);
        if (result) {
            notify();
        }
        return result;
    }

    function clearTray() {
        GameLogic.clearTray(state.tray, state.inventory);
        notify();
    }

    function pressProof() {
        state.attempts++;
        var playerText = GameLogic.getTextFromTray(state.tray);
        var level = getCurrentLevel();
        var result = GameLogic.compareTexts(playerText, level.correctText);
        
        state.proofResult = result;
        state.isProofVisible = true;

        if (result.isCorrect) {
            var levelScore = GameLogic.calculateScore(state.currentLevel + 1, state.attempts, 0);
            state.score += levelScore;
            state.isComplete = true;
        }

        notify();
        return result;
    }

    function hideProof() {
        state.isProofVisible = false;
        notify();
    }

    function nextLevel() {
        if (state.currentLevel < LEVELS.length - 1) {
            return initLevel(state.currentLevel + 1);
        }
        return false;
    }

    function prevLevel() {
        if (state.currentLevel > 0) {
            return initLevel(state.currentLevel - 1);
        }
        return false;
    }

    function toggleSound() {
        state.soundEnabled = !state.soundEnabled;
        notify();
        return state.soundEnabled;
    }

    function addScore(points) {
        state.score += points;
        notify();
    }

    function getState() {
        return state;
    }

    return {
        subscribe: subscribe,
        initLevel: initLevel,
        getCurrentLevel: getCurrentLevel,
        placeType: placeType,
        removeType: removeType,
        moveType: moveType,
        clearTray: clearTray,
        pressProof: pressProof,
        hideProof: hideProof,
        nextLevel: nextLevel,
        prevLevel: prevLevel,
        toggleSound: toggleSound,
        addScore: addScore,
        getState: getState
    };
})();
