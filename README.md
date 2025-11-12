```markdown
# webprograma-o2

Implementação da Entrega 2 — aplicação de CSS3 com sistema de design, grid responsivo, componentes interativos e acessibilidade melhorada.

## Principais features implementadas

### Sistema de Design
- Variáveis CSS com paleta >= 8 cores, tipografia com >=5 tamanhos, espaçamento modular (8/16/24/32/48/64px)
- Grid responsivo 12-colunas com media queries (breakpoints: 320, 480, 768, 1024, 1280px)

### Navegação e Interação
- Menu responsivo com submenu dropdown
- Menu mobile com hamburger (toggle)
- Submenu com animações suaves (fadeIn, slideDown)
- Focus trap no modal (navegação Tab confinada)
- Keyboard handling: Esc para fechar modal, Enter para ações

### Componentes UI com Animações
- **Botões**: hover/focus/active/disabled states, efeito lift (translateY), ripple-like overlay
- **Cartões**: hover effect com elevação e shadow expansion
- **Badges/Tags**: hover states com scale e cor
- **Alerts**: animação slideDown, border-left colorida
- **Modal**: fade in backdrop + scale in panel, focus trap, fecha com Esc ou click outside
- **Formulários**: validação visual em tempo real, inputs com hover/focus transitions

### Acessibilidade
- Suporte a `prefers-reduced-motion` (desativa animações)
- Focus trap no modal com navegação Tab/Shift+Tab
- ARIA labels aprimorados (aria-expanded, aria-hidden, aria-modal)
- Validação progressiva com feedback visual
- Scroll behavior suave (scroll-behavior:smooth)

### Melhorias Recentes
- Animações CSS: @keyframes fadeIn, slideDown, scaleIn, modalBackdropIn, modalPanelIn
- Transições suaves (0.2s–0.5s ease) em todos os componentes
- Refatoração JS com padrão Module (App object) para melhor organização
- Validação de campos em tempo real (blur + input events)
- Efeito hover em cards e nav items
- Shadow enhancement no header sticky

## Como testar localmente (Windows)

### Opção 1: Abrir arquivo direto
```powershell
start .\index.html
```

### Opção 2: Servir com Python
```powershell
python -m http.server 8000
start http://localhost:8000/index.html
```

### Opção 3: Usar Node.js http-server
```powershell
npx http-server -p 8000
start http://localhost:8000
```

## Arquivos-chave

- `assets/css/styles.css` — sistema de design, grid, animações, componentes estilizados
- `assets/js/scripts.js` — módulo App com nav, modal, validação, focus trap
- `index.html`, `cadastro.html`, `projeto.html` — páginas demonstrativas
- `README.md` — este arquivo

## Estrutura de Componentes

### Cartões (Cards)
```html
<div class="card">
  <h3>Título <span class="badge">Tag</span></h3>
  <p>Descrição...</p>
</div>
```

### Botões
```html
<button class="btn">Primário</button>
<button class="btn btn--ghost">Ghost</button>
<button class="btn" disabled>Desativado</button>
```

### Grid Responsivo
```html
<div class="row">
  <div class="col-12 col-6@sm col-4@md">Coluna</div>
</div>
```

### Modal
```html
<div id="demo-modal" class="modal" aria-modal="true" aria-hidden="true">
  <div class="modal-panel">
    <button class="modal-close">✕</button>
    <h2>Conteúdo</h2>
  </div>
</div>
```

## Customização

### Adicionar nova cor de badge
```css
.badge--custom {
  background: var(--custom-color);
  color: var(--white);
}
```

### Adicionar mais colunas
```css
@media (min-width: var(--bp-md)) {
  .col-5@md { grid-column: span 5; }
  .col-7@md { grid-column: span 7; }
}
```

### Desativar animações globalmente
No CSS, comentar as linhas de `@keyframes` ou usar:
```css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

## Suporte a Navegadores

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support (12+)
- IE 11: Não suportado (usa Grid CSS, CSS Custom Properties, etc.)

## Pontos de Melhoria Futuros

- [ ] Testes de acessibilidade com axe DevTools
- [ ] Dark mode com media query `prefers-color-scheme`
- [ ] Animação de loading states
- [ ] Integração de ícones SVG
- [ ] Sistema de notificações (toasts)
- [ ] Validação avançada (regex patterns, custom validators)
``` 
# webprograma-o2