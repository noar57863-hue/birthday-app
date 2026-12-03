import { useI18nContext } from '../context/I18nContext';

export default function ChooseLanguage() {
  // חילוץ רק של פונקציית השינוי באמצעות destructuring
  const { changeLanguage } = useI18nContext();

  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f2fbfb',
    border: '1px solid #cce7e8',
    borderRadius: '14px',
    padding: '14px 20px',
    marginBottom: '20px',
  };

  const selectStyle = {
    padding: '8px 14px',
    borderRadius: '10px',
    border: '1px solid #80cbc4',
    backgroundColor: '#ffffff',
    color: '#2d3748',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    outline: 'none',
  };

  return (
    <div style={containerStyle}>
      <label htmlFor="language-select" style={{ fontWeight: '600', color: '#2a9d8f' }}>
        בחירת שפה / Language:
      </label>

      <select
        id="language-select"
        defaultValue="he"
        style={selectStyle}
        onChange={(e) => changeLanguage(e.target.value)}
      >
        <option value="he">עברית (Hebrew)</option>
        <option value="en">אנגלית (English)</option>
        <option value="fr">צרפתית (Français)</option>
      </select>
    </div>
  );
}