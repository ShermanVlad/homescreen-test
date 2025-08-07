import { useState, useRef, useEffect } from 'react';
import { GRID_SIZE, MIN_BLOCK_SIZE } from '../../constants';
import { snapToGrid } from '../../utils/helpers';
import './DraggableBlock.css';

const DraggableBlock = ({ block, isSelected, onMove, onResize, onResizeAndMove, onSelect, onDelete }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState({ width: 0, height: 0 });
  const [resizeStart, setResizeStart] = useState({ width: 0, height: 0, x: 0, y: 0 });
  const [resizeDirection, setResizeDirection] = useState(null);
  const blockRef = useRef(null);

  const handleMouseDown = (e) => {
    if (e.target.classList.contains('resize-handle')) return;
    
    setDragOffset({
      x: e.clientX - block.x,
      y: e.clientY - block.y
    });
    setDragStart({
      width: block.width,
      height: block.height
    });
    setIsDragging(true);
    onSelect(block.id);
  };

  const handleMouseMove = (e) => {
    if (!isDragging && !isResizing) return;

    const minSize = MIN_BLOCK_SIZE;

    if (isDragging) {
      const newX = snapToGrid(e.clientX - dragOffset.x);
      const newY = snapToGrid(e.clientY - dragOffset.y);
      
      const maxX = window.innerWidth - dragStart.width;
      const maxY = window.innerHeight - dragStart.height;
      
      const clampedX = Math.max(0, Math.min(newX, maxX));
      const clampedY = Math.max(0, Math.min(newY, maxY));
      
      onMove(block.id, clampedX, clampedY);
    }

    if (isResizing) {
      let newWidth = resizeStart.width;
      let newHeight = resizeStart.height;
      let newX = resizeStart.x;
      let newY = resizeStart.y;
      let shouldMove = false;

      if (resizeDirection.includes('e')) {
        const deltaX = e.clientX - resizeStart.mouseStartX;
        newWidth = snapToGrid(resizeStart.width + deltaX);
      }
      if (resizeDirection.includes('w')) {
        const deltaX = resizeStart.mouseStartX - e.clientX;
        const newWidthFromDelta = snapToGrid(resizeStart.width + deltaX);
        const maxLeft = resizeStart.x + resizeStart.width - minSize;
        newX = Math.max(0, Math.min(resizeStart.x + resizeStart.width - newWidthFromDelta, maxLeft));
        newWidth = snapToGrid(resizeStart.x + resizeStart.width - newX);
        shouldMove = true;
      }
      if (resizeDirection.includes('s')) {
        const deltaY = e.clientY - resizeStart.mouseStartY;
        newHeight = snapToGrid(resizeStart.height + deltaY);
      }
      if (resizeDirection.includes('n')) {
        const deltaY = resizeStart.mouseStartY - e.clientY;
        const newHeightFromDelta = snapToGrid(resizeStart.height + deltaY);
        const maxTop = resizeStart.y + resizeStart.height - minSize;
        newY = Math.max(0, Math.min(resizeStart.y + resizeStart.height - newHeightFromDelta, maxTop));
        newHeight = snapToGrid(resizeStart.y + resizeStart.height - newY);
        shouldMove = true;
      }

      const maxWidth = window.innerWidth - newX;
      const maxHeight = window.innerHeight - newY;
      
      newWidth = Math.max(minSize, Math.min(newWidth, maxWidth));
      newHeight = Math.max(minSize, Math.min(newHeight, maxHeight));

      if (newWidth >= minSize && newHeight >= minSize && newWidth <= maxWidth && newHeight <= maxHeight) {
        if (shouldMove && (newX !== resizeStart.x || newY !== resizeStart.y)) {
          onResizeAndMove(block.id, newWidth, newHeight, newX, newY);
        } else {
          onResize(block.id, newWidth, newHeight);
        }
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
    setResizeDirection(null);
  };

  const handleResizeStart = (e, direction) => {
    e.stopPropagation();
    setIsResizing(true);
    setResizeDirection(direction);
    
    const rect = blockRef.current.getBoundingClientRect();
    setResizeStart({
      width: block.width,
      height: block.height,
      x: block.x,
      y: block.y,
      mouseStartX: e.clientX,
      mouseStartY: e.clientY
    });
    onSelect(block.id);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(block.id);
  };

  useEffect(() => {
    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, dragOffset, dragStart, resizeDirection, resizeStart]);

  return (
    <div
      ref={blockRef}
      className={`draggable-block ${isSelected ? 'selected' : ''}`}
      style={{
        left: block.x,
        top: block.y,
        width: block.width,
        height: block.height,
        zIndex: block.zIndex
      }}
      onMouseDown={handleMouseDown}
    >
      <div className="block-content">
        <span className="block-number">{block.id}</span>
        <button className="delete-button" onClick={handleDelete}>
          ×
        </button>
      </div>
      
      <div className="resize-handle resize-handle-n" onMouseDown={(e) => handleResizeStart(e, 'n')} />
      <div className="resize-handle resize-handle-s" onMouseDown={(e) => handleResizeStart(e, 's')} />
      <div className="resize-handle resize-handle-e" onMouseDown={(e) => handleResizeStart(e, 'e')} />
      <div className="resize-handle resize-handle-w" onMouseDown={(e) => handleResizeStart(e, 'w')} />
      <div className="resize-handle resize-handle-ne" onMouseDown={(e) => handleResizeStart(e, 'ne')} />
      <div className="resize-handle resize-handle-nw" onMouseDown={(e) => handleResizeStart(e, 'nw')} />
      <div className="resize-handle resize-handle-se" onMouseDown={(e) => handleResizeStart(e, 'se')} />
      <div className="resize-handle resize-handle-sw" onMouseDown={(e) => handleResizeStart(e, 'sw')} />
    </div>
  );
};

export default DraggableBlock; 