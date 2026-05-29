import React from 'react';

function ActivityItem({ activity, index, onDelete }) {
  return (
    <li style={{ marginBottom: '10px' }}>
      {activity}
      <button
        onClick={() => onDelete(index)}
        style={{ marginLeft: '15px', color: 'white', backgroundColor: 'red', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer' }}
      >
        Hapus
      </button>
    </li>
  );
}

export default ActivityItem;