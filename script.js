/**
 * Single Page Application (SPA) - Diagramas de Engenharia de Software
 * Gerencia navegação entre seções de diagramas
 */

(function () {
    'use strict';

    // ========================================================================
    // STATE & CONFIG
    // ========================================================================
    const CONFIG = {
        sectionSelector: '.section',
        navItemSelector: '.nav-item',
        activeClass: 'active',
    };

    // ========================================================================
    // DOM ELEMENTS
    // ========================================================================
    const navItems = document.querySelectorAll(CONFIG.navItemSelector);
    const sections = document.querySelectorAll(CONFIG.sectionSelector);

    // ========================================================================
    // UTILITY FUNCTIONS
    // ========================================================================

    /**
     * Deativa todas as seções e itens de navegação
     */
    function deactivateAll() {
        sections.forEach(section => section.classList.remove(CONFIG.activeClass));
        navItems.forEach(item => item.classList.remove(CONFIG.activeClass));
    }

    /**
     * Ativa uma seção específica e seu correspondente item de navegação
     * @param {string} sectionId - ID da seção a ativar
     */
    function activateSection(sectionId) {
        deactivateAll();

        const section = document.getElementById(sectionId);
        const navItem = document.querySelector(`[data-section="${sectionId}"]`);

        if (section) section.classList.add(CONFIG.activeClass);
        if (navItem) navItem.classList.add(CONFIG.activeClass);

        // Scroll para o topo do conteúdo
        const mainContent = document.querySelector('main.content');
        if (mainContent) mainContent.scrollTop = 0;
    }

    // ========================================================================
    // EVENT LISTENERS
    // ========================================================================

    /**
     * Adiciona listeners para todos os itens do menu
     */
    navItems.forEach(navItem => {
        navItem.addEventListener('click', function () {
            const sectionId = this.getAttribute('data-section');
            activateSection(sectionId);
        });

        // Efeito visual ao passar o mouse (em desktop)
        navItem.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // ========================================================================
    // EXPAND BUTTONS
    // ========================================================================

    const EXPAND_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
        <polyline points="15 3 21 3 21 9"/>
        <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>`;

    function addExpandButtons() {
        document.querySelectorAll('.diagram-item').forEach(item => {
            const img = item.querySelector('img');
            if (!img) return;

            const link = document.createElement('a');
            link.className = 'diagram-expand';
            link.href = img.src;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.title = 'Abrir em nova aba';
            link.innerHTML = EXPAND_ICON;

            item.appendChild(link);
        });
    }

    // ========================================================================
    // INITIALIZATION
    // ========================================================================

    /**
     * Inicializa a aplicação
     * Ativa a primeira seção por padrão
     */
    function init() {
        console.log('Diagramas SPA inicializado com sucesso');
        addExpandButtons();
    }

    // Inicia a aplicação quando o DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
