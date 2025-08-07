import { useState } from 'react';
import DraggableBlock from './DraggableBlock';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { STORAGE_KEYS, DEFAULT_BLOCK_WIDTH, DEFAULT_BLOCK_HEIGHT } from '../../constants';
import './Dashboard.css';

const Dashboard = () => {
  const [selectedBlock, setSelectedBlock] = useState(null);

  const defaultBlocks = [
    { id: 1, x: 10, y: 10, width: DEFAULT_BLOCK_WIDTH, height: DEFAULT_BLOCK_HEIGHT, zIndex: 1 },
    { id: 2, x: 320, y: 10, width: DEFAULT_BLOCK_WIDTH, height: DEFAULT_BLOCK_HEIGHT, zIndex: 1 },
    { id: 3, x: 630, y: 10, width: DEFAULT_BLOCK_WIDTH, height: DEFAULT_BLOCK_HEIGHT, zIndex: 1 },
    { id: 4, x: 10, y: 120, width: DEFAULT_BLOCK_WIDTH, height: DEFAULT_BLOCK_HEIGHT, zIndex: 1 },
    { id: 5, x: 320, y: 120, width: DEFAULT_BLOCK_WIDTH, height: DEFAULT_BLOCK_HEIGHT, zIndex: 1 }
  ];

  const [blocks, setBlocks] = useLocalStorage(STORAGE_KEYS.DASHBOARD_BLOCKS, defaultBlocks);

  const handleBlockMove = (id, x, y) => {
    setBlocks(prev => prev.map(block => 
      block.id === id ? { ...block, x, y } : block
    ));
  };

  const handleBlockResize = (id, width, height) => {
    setBlocks(prev => prev.map(block => 
      block.id === id ? { ...block, width, height } : block
    ));
  };

  const handleBlockResizeAndMove = (id, width, height, x, y) => {
    setBlocks(prev => prev.map(block => 
      block.id === id ? { ...block, width, height, x, y } : block
    ));
  };

  const handleBlockSelect = (id) => {
    setSelectedBlock(id);
    setBlocks(prev => prev.map(block => ({
      ...block,
      zIndex: block.id === id ? 10 : 1
    })));
  };

  const handleBlockDelete = (id) => {
    setBlocks(prev => prev.filter(block => block.id !== id));
    if (selectedBlock === id) {
      setSelectedBlock(null);
    }
  };

  const resetToDefault = () => {
    setBlocks(defaultBlocks);
    setSelectedBlock(null);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Interactive Dashboard</h1>
        <button onClick={resetToDefault} className="reset-button">
          Reset to Default
        </button>
      </div>
      <div className="dashboard-workspace">
        {blocks.map(block => (
          <DraggableBlock
            key={block.id}
            block={block}
            isSelected={selectedBlock === block.id}
            onMove={handleBlockMove}
            onResize={handleBlockResize}
            onResizeAndMove={handleBlockResizeAndMove}
            onSelect={handleBlockSelect}
            onDelete={handleBlockDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard; 