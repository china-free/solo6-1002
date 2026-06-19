var AudioSystem = (function() {
    var audioContext = null;
    var masterGain = null;
    var enabled = true;

    function init() {
        if (audioContext) return;
        
        try {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            masterGain = audioContext.createGain();
            masterGain.gain.value = 0.3;
            masterGain.connect(audioContext.destination);
        } catch (e) {
            console.warn('Web Audio API not supported');
            enabled = false;
        }
    }

    function ensureContext() {
        if (!audioContext) {
            init();
        }
        if (audioContext && audioContext.state === 'suspended') {
            audioContext.resume();
        }
    }

    function playTypeClick() {
        if (!enabled) return;
        ensureContext();
        if (!audioContext) return;

        var now = audioContext.currentTime;
        
        var osc1 = audioContext.createOscillator();
        var osc2 = audioContext.createOscillator();
        var gain = audioContext.createGain();
        
        osc1.type = 'square';
        osc1.frequency.setValueAtTime(800, now);
        osc1.frequency.exponentialRampToValueAtTime(400, now + 0.03);
        
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(1200, now);
        osc2.frequency.exponentialRampToValueAtTime(600, now + 0.02);
        
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(masterGain);
        
        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.1);
        osc2.stop(now + 0.1);
    }

    function playTypePlace() {
        if (!enabled) return;
        ensureContext();
        if (!audioContext) return;

        var now = audioContext.currentTime;
        
        var osc = audioContext.createOscillator();
        var osc2 = audioContext.createOscillator();
        var gain = audioContext.createGain();
        var filter = audioContext.createBiquadFilter();
        
        filter.type = 'lowpass';
        filter.frequency.value = 2000;
        filter.Q.value = 0.5;
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.06);
        
        osc2.type = 'square';
        osc2.frequency.setValueAtTime(500, now);
        osc2.frequency.exponentialRampToValueAtTime(250, now + 0.04);
        
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        
        osc.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);
        
        osc.start(now);
        osc2.start(now);
        osc.stop(now + 0.15);
        osc2.stop(now + 0.15);
    }

    function playTypeClash() {
        if (!enabled) return;
        ensureContext();
        if (!audioContext) return;

        var now = audioContext.currentTime;
        
        var osc1 = audioContext.createOscillator();
        var osc2 = audioContext.createOscillator();
        var osc3 = audioContext.createOscillator();
        var gain = audioContext.createGain();
        var filter = audioContext.createBiquadFilter();
        
        filter.type = 'bandpass';
        filter.frequency.value = 1500;
        filter.Q.value = 1;
        
        osc1.type = 'square';
        osc1.frequency.setValueAtTime(900, now);
        osc1.frequency.exponentialRampToValueAtTime(450, now + 0.05);
        
        osc2.type = 'sawtooth';
        osc2.frequency.setValueAtTime(1800, now);
        osc2.frequency.exponentialRampToValueAtTime(900, now + 0.04);
        
        osc3.type = 'sine';
        osc3.frequency.setValueAtTime(200, now);
        osc3.frequency.exponentialRampToValueAtTime(100, now + 0.08);
        
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        
        osc1.connect(filter);
        osc2.connect(filter);
        osc3.connect(gain);
        filter.connect(gain);
        gain.connect(masterGain);
        
        osc1.start(now);
        osc2.start(now);
        osc3.start(now);
        osc1.stop(now + 0.12);
        osc2.stop(now + 0.12);
        osc3.stop(now + 0.12);
    }

    function playPressDown() {
        if (!enabled) return;
        ensureContext();
        if (!audioContext) return;

        var now = audioContext.currentTime;
        
        var osc = audioContext.createOscillator();
        var gain = audioContext.createGain();
        var filter = audioContext.createBiquadFilter();
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, now);
        filter.frequency.exponentialRampToValueAtTime(200, now + 0.3);
        
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(60, now + 0.3);
        
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);
        
        osc.start(now);
        osc.stop(now + 0.4);
    }

    function playPressUp() {
        if (!enabled) return;
        ensureContext();
        if (!audioContext) return;

        var now = audioContext.currentTime;
        
        var osc = audioContext.createOscillator();
        var gain = audioContext.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(400, now + 0.15);
        
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        
        osc.connect(gain);
        gain.connect(masterGain);
        
        osc.start(now);
        osc.stop(now + 0.2);
    }

    function playPaperRustle() {
        if (!enabled) return;
        ensureContext();
        if (!audioContext) return;

        var now = audioContext.currentTime;
        var duration = 0.5;
        
        var bufferSize = audioContext.sampleRate * duration;
        var buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
        var data = buffer.getChannelData(0);
        
        for (var i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
        }
        
        var noise = audioContext.createBufferSource();
        noise.buffer = buffer;
        
        var filter = audioContext.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = 1000;
        
        var gain = audioContext.createGain();
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);
        
        noise.start(now);
    }

    function playSuccess() {
        if (!enabled) return;
        ensureContext();
        if (!audioContext) return;

        var now = audioContext.currentTime;
        var notes = [523.25, 659.25, 783.99, 1046.50];
        
        notes.forEach(function(freq, i) {
            var osc = audioContext.createOscillator();
            var gain = audioContext.createGain();
            
            osc.type = 'sine';
            osc.frequency.value = freq;
            
            var startTime = now + i * 0.1;
            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(0.15, startTime + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3);
            
            osc.connect(gain);
            gain.connect(masterGain);
            
            osc.start(startTime);
            osc.stop(startTime + 0.35);
        });
    }

    function playError() {
        if (!enabled) return;
        ensureContext();
        if (!audioContext) return;

        var now = audioContext.currentTime;
        
        var osc1 = audioContext.createOscillator();
        var osc2 = audioContext.createOscillator();
        var gain = audioContext.createGain();
        
        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(200, now);
        osc1.frequency.setValueAtTime(150, now + 0.15);
        
        osc2.type = 'square';
        osc2.frequency.setValueAtTime(100, now);
        osc2.frequency.setValueAtTime(75, now + 0.15);
        
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(masterGain);
        
        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.3);
        osc2.stop(now + 0.3);
    }

    function toggle() {
        enabled = !enabled;
        return enabled;
    }

    function isEnabled() {
        return enabled;
    }

    function setVolume(vol) {
        if (masterGain) {
            masterGain.gain.value = vol;
        }
    }

    return {
        init: init,
        playTypeClick: playTypeClick,
        playTypePlace: playTypePlace,
        playTypeClash: playTypeClash,
        playPressDown: playPressDown,
        playPressUp: playPressUp,
        playPaperRustle: playPaperRustle,
        playSuccess: playSuccess,
        playError: playError,
        toggle: toggle,
        isEnabled: isEnabled,
        setVolume: setVolume
    };
})();
