        const audioEngine = {
            context: null,
            master: null,
            musicGain: null,
            musicSource: null,
            ensure() {
                if (this.context) {
                    if (this.context.state === 'suspended') this.context.resume();
                    return this.context;
                }
                const AudioContextClass = window.AudioContext || window.webkitAudioContext;
                if (!AudioContextClass) return null;
                this.context = new AudioContextClass();
                this.master = this.context.createGain();
                this.master.gain.value = 0.8;
                this.master.connect(this.context.destination);
                return this.context;
            },
            tone(frequency, duration = 0.04, volume = 0.045, type = 'sine') {
                if (!gameState.settings.sfx) return;
                const context = this.ensure();
                if (!context) return;
                const oscillator = context.createOscillator();
                const gain = context.createGain();
                const now = context.currentTime;
                oscillator.type = type;
                oscillator.frequency.setValueAtTime(frequency, now);
                gain.gain.setValueAtTime(0.0001, now);
                gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
                oscillator.connect(gain);
                gain.connect(this.master);
                oscillator.start(now);
                oscillator.stop(now + duration + 0.02);
            },
            button() {
                this.tone(520, 0.04, 0.035, 'triangle');
            },
            notification(type) {
                if (type === 'return_urgent') {
                    this.tone(360, 0.09, 0.06, 'sawtooth');
                    setTimeout(() => this.tone(480, 0.11, 0.06, 'sawtooth'), 110);
                    return;
                }
                const frequency = {
                    admit: 660,
                    change: 390,
                    followup: 780,
                    lab: 520,
                    finish_diag: 700,
                    surgery_sched: 600,
                    surgery_ok: 820,
                    surgery_warn: 370
                }[type] || 500;
                this.tone(frequency, (type === 'change' || type === 'surgery_warn') ? 0.09 : 0.06, 0.05, 'sine');
            },
            startMusic() {
                if (!gameState.settings.music) return;
                const context = this.ensure();
                if (!context || this.musicSource) return;
                const frameCount = context.sampleRate * 2;
                const buffer = context.createBuffer(1, frameCount, context.sampleRate);
                const data = buffer.getChannelData(0);
                let last = 0;
                for (let i = 0; i < frameCount; i++) {
                    const white = Math.random() * 2 - 1;
                    last = last * 0.985 + white * 0.015;
                    data[i] = last;
                }
                const source = context.createBufferSource();
                const filter = context.createBiquadFilter();
                const gain = context.createGain();
                source.buffer = buffer;
                source.loop = true;
                filter.type = 'lowpass';
                filter.frequency.value = 420;
                gain.gain.value = 0.014;
                source.connect(filter);
                filter.connect(gain);
                gain.connect(this.master);
                source.start();
                this.musicSource = source;
                this.musicGain = gain;
            },
            stopMusic() {
                if (this.musicSource) {
                    try {
                        this.musicSource.stop();
                    } catch (error) {
                        console.warn('停止音乐失败', error);
                    }
                }
                this.musicSource = null;
                this.musicGain = null;
            }
        };

        document.addEventListener('click', (event) => {
            const button = event.target.closest('button');
            if (!button || button.disabled) return;
            audioEngine.button();
            if (gameState.settings.music && !audioEngine.musicSource) {
                audioEngine.startMusic();
            }
        });

        // ========== NOTIFICATION SYSTEM ==========
