import React, { useState } from 'react';

const Settings = ({ settings, onSettingsChange }) => {
  const [localSettings, setLocalSettings] = useState(settings);

  const handleHoursChange = (day, value) => {
    const newSettings = {
      ...localSettings,
      workHours: {
        ...localSettings.workHours,
        [day]: value ? parseInt(value, 10) : 0,
      },
    };
    setLocalSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const daysOfWeek = [
    { key: 'Segunda', label: 'Segunda-feira' },
    { key: 'Terca', label: 'Terça-feira' },
    { key: 'Quarta', label: 'Quarta-feira' },
    { key: 'Quinta', label: 'Quinta-feira' },
    { key: 'Sexta', label: 'Sexta-feira' },
    { key: 'Sabado', label: 'Sábado' },
    { key: 'Domingo', label: 'Domingo' },
  ];

  return (
    <div className="settings-panel">
      <h3>Configurações de Horas de Trabalho</h3>
      <div className="settings-grid">
        {daysOfWeek.map(({ key, label }) => (
          <div key={key} className="setting-item">
            <label>{label}:</label>
            <input
              type="number"
              min="0"
              max="24"
              value={localSettings.workHours[key]}
              onChange={(e) => handleHoursChange(key, e.target.value)}
            />
            <span> horas</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Settings;
