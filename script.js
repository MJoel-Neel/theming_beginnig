(function () {
    'use strict';

    const STORAGE_KEY = 'theme';
    const btn = document.getElementById('themeBtn');
    const status = document.getElementById('themeStatus');
    const label = btn ? btn.querySelector('.label') : null;

    /* --- Accès sécurisé au localStorage (amélioration 12) --- */
    const storage = {
        get(key) {
            try {
                return window.localStorage.getItem(key);
            } catch (err) {
                console.warn('localStorage indisponible en lecture :', err);
                return null;
            }
        },
        set(key, value) {
            try {
                window.localStorage.setItem(key, value);
            } catch (err) {
                console.warn('localStorage indisponible en écriture :', err);
            }
        }
    };

    /* --- Détection de la préférence système (amélioration 5) --- */
    function prefersDark() {
        return !!(
            window.matchMedia &&
            window.matchMedia('(prefers-color-scheme: dark)').matches
        );
    }

    /* --- Application du thème (amélioration 10) --- */
    function applyTheme(isDark, persist) {
        document.body.classList.toggle('dark', isDark);
        if (persist) {
            storage.set(STORAGE_KEY, isDark ? 'dark' : 'light');
        }
        updateUI(isDark);
    }

    /* --- Mise à jour de l'interface (améliorations 4 et 11) --- */
    function updateUI(isDark) {
        if (!btn) return;

        btn.setAttribute('aria-pressed', String(isDark));
        btn.setAttribute(
            'aria-label',
            isDark ? 'Passer au thème clair' : 'Passer au thème sombre'
        );

        if (label) {
            label.textContent = isDark ? 'Thème clair' : 'Thème sombre';
        }
        if (status) {
            status.textContent =
                'Thème actuel : ' + (isDark ? 'sombre' : 'clair');
        }
    }

    /* --- Initialisation --- */
    function init() {
        if (!btn) {
            console.warn('Bouton de thème introuvable.');
            return;
        }

        const stored = storage.get(STORAGE_KEY);
        const isDark = stored === 'dark' || (stored === null && prefersDark());
        applyTheme(isDark, false);

        btn.addEventListener('click', function () {
            const currentlyDark = document.body.classList.contains('dark');
            applyTheme(!currentlyDark, true);
        });

        /* Suivi de la préférence système si l'utilisateur n'a rien choisi */
        if (window.matchMedia) {
            const mq = window.matchMedia('(prefers-color-scheme: dark)');
            const handler = function (e) {
                if (storage.get(STORAGE_KEY) === null) {
                    applyTheme(e.matches, false);
                }
            };
            if (typeof mq.addEventListener === 'function') {
                mq.addEventListener('change', handler);
            } else if (typeof mq.addListener === 'function') {
                mq.addListener(handler); // anciens navigateurs
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }


    /* --- Interactivité du bouton secondaire --- */
    const demoBtn = document.getElementById('demoActionBtn');
    const demoInput = document.getElementById('demoInput');
    const demoOutput = document.getElementById('demoOutput');

    if (demoBtn && demoInput && demoOutput) {
        demoBtn.addEventListener('click', function () {
            const texteSaisi = demoInput.value.trim();

            if (texteSaisi !== "") {
                demoOutput.textContent = `✅ Vous avez saisi : "${texteSaisi}"`;
                demoOutput.style.color = 'var(--accent)'; // Prend la couleur du thème
            } else {
                demoOutput.textContent = '⚠️ Veuillez saisir un texte avant de cliquer.';
                demoOutput.style.color = '#d9534f'; // Couleur rouge pour l'avertissement
            }
        });
    }
})();