"use client";

import SummaryItem from './SummaryItem';
import Button from './Button';
import './SummaryPanel.css';

const data = [
  { id: 1, title: 'Reaction', score: 80, iconPath: '/icon-reaction.svg', colorVar: '--light-red', bgVar: '--light-red-bg' },
  { id: 2, title: 'Memory', score: 92, iconPath: '/icon-memory.svg', colorVar: '--orangey-yellow', bgVar: '--orangey-yellow-bg' },
  { id: 3, title: 'Verbal', score: 61, iconPath: '/icon-verbal.svg', colorVar: '--green-teal', bgVar: '--green-teal-bg' },
  { id: 4, title: 'Visual', score: 73, iconPath: '/icon-visual.svg', colorVar: '--cobalt-blue', bgVar: '--cobalt-blue-bg' },
];

const SummaryPanel = () => {
  return (
    <div className="summary-panel">
      <h3 className="summary-title">Summary</h3>

      <div className="items-container">
        {data.map(item => (
          <SummaryItem key={item.id} {...item} />
        ))}
      </div>

      <Button>Continue</Button>
    </div>
  );
}

export default SummaryPanel;