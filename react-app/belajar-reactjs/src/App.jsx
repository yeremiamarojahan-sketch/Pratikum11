import { useState } from 'react';
import ActivityItem from './ActivityItem';

function App() {
  const [activities, setActivities] = useState([
    "Mengerjakan Tugas Pendahuluan",
    "Membaca Modul React",
    "Praktikum Web"
  ]);

  const [newActivity, setNewActivity] = useState("");

  const handleAddActivity = () => {
    if (newActivity.trim() !== "") {
      setActivities([...activities, newActivity]);
      setNewActivity("");
    }
  };

  const handleDeleteActivity = (indexToRemove) => {
    const updatedActivities = activities.filter((_, index) => index !== indexToRemove);
    setActivities(updatedActivities);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Aplikasi Daftar Aktivitas Mahasiswa</h2>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={newActivity}
          onChange={(e) => setNewActivity(e.target.value)}
          placeholder="Masukkan nama aktivitas..."
          style={{ padding: '6px', width: '250px', marginRight: '10px' }}
        />
        <button onClick={handleAddActivity} style={{ padding: '6px 12px', cursor: 'pointer' }}>
          Tambah Aktivitas
        </button>
      </div>

      {activities.length === 0 ? (
        <p style={{ color: 'gray', fontStyle: 'italic' }}>Belum ada Data</p>
      ) : (
        <ul>
          {activities.map((activity, index) => (
            <ActivityItem
              key={index}
              activity={activity}
              index={index}
              onDelete={handleDeleteActivity}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;