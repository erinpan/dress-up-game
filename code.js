// Drag & drop + click-to-apply for reliability (works even without dragging)
window.addEventListener('DOMContentLoaded', () => {
    // Set default back hair once
    const hairBack = document.getElementById('hairback');
    hairBack.className = 'hairback';
  
    // Make each swatch draggable and clickable
    document.querySelectorAll('.swatch').forEach(swatch => {
      swatch.setAttribute('draggable', 'true');
      swatch.addEventListener('dragstart', onDragStart);
      swatch.addEventListener('click', onSwatchClick);
    });
  
    // Allow dropping anywhere on the board
    const board = document.getElementById('container');
    board.addEventListener('dragover', onDragOver);
    board.addEventListener('drop', onDrop);
  });
  
  function onDragStart(e) {
    const part  = e.currentTarget.dataset.part;   // 'hair' | 'dress' | 'shoe'
    const style = e.currentTarget.dataset.style;  // e.g., 'hairfront2'
    e.dataTransfer.setData('text/plain', JSON.stringify({ part, style }));
  }
  
  function onDragOver(e) {
    e.preventDefault(); // necessary to allow drop
  }
  
  function onDrop(e) {
    e.preventDefault();
    const raw = e.dataTransfer.getData('text/plain');
    if (!raw) return;
    const { part, style } = JSON.parse(raw);
    applyStyle(part, style);
  }
  
  function onSwatchClick(e) {
    const part  = e.currentTarget.dataset.part;
    const style = e.currentTarget.dataset.style;
    applyStyle(part, style);
  }
  
  function applyStyle(part, style) {
    const hairFront = document.getElementById('hairfront');
    const hairBack  = document.getElementById('hairback');
    const clothes   = document.getElementById('clothes');
    const shoes     = document.getElementById('shoes');
  
    if (part === 'hair') {
      // keep the back hair asset visible; switch the front hair style
      hairBack.className  = 'hairback';
      hairFront.className = style; // 'hairfront1' | 'hairfront2' | 'hairfront3'
    } else if (part === 'dress') {
      clothes.className = style;   // 'dress1' | 'dress2' | 'dress3'
    } else if (part === 'shoe') {
      shoes.className = style;     // 'shoe1' | 'shoe2' | 'shoe3'
    }
  }
  