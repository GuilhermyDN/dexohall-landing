/* ======================================================================
   CIDADES.JS - Scripts Específicos
====================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initSidebarMarket();
});

function initSidebarMarket() {
  const list = document.getElementById('sidebarMarketList');
  if (!list) return;

  // Dados Simulados para o Widget Lateral
  const data = [
    { n: 'IBOV', v: '128k', c: '+1.2%', up: true },
    { n: 'PETR4', v: '38.40', c: '-0.5%', up: false },
    { n: 'VALE3', v: '62.10', c: '+0.8%', up: true },
    { n: 'FII', v: '102.4', c: '+0.1%', up: true }
  ];

  const html = data.map(i => `
    <div class="stock-row" style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid rgba(255,255,255,0.05);">
      <div><strong style="color:#fff">${i.n}</strong></div>
      <div style="text-align:right">
        <span style="color:#ccc; display:block; font-size:12px">${i.v}</span>
        <span style="font-size:11px; color:${i.up?'#4ade80':'#ef4444'}">${i.c}</span>
      </div>
    </div>
  `).join('');

  list.innerHTML = html;
}