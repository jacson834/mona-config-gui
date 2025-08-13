import React, { useState, useMemo } from 'react';
import * as pdfjsLib from 'pdfjs-dist/build/pdf';
import { parseTimeSheet } from './TimeSheetParser';
import Settings from './Settings';
import DragDropFileUpload from './DragDropFileUpload';
import { generateTxtReport, generatePdfReport } from './ReportGenerator';
import './App.css';

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const initialSettings = {
  workHours: {
    Segunda: 8,
    Terca: 8,
    Quarta: 8,
    Quinta: 8,
    Sexta: 8,
    Sabado: 0,
    Domingo: 0,
  },
};

const timeToMinutes = (timeStr) => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
};

const formatMinutes = (totalMinutes) => {
    if (totalMinutes < 0) totalMinutes = 0;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
};

function App() {
  const [timeRecords, setTimeRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState(initialSettings);

  const handleFileSelect = (file) => {
    if (file && file.type === 'application/pdf') {
      setLoading(true);
      setTimeRecords([]);
      const reader = new FileReader();
      reader.onload = async (e) => {
        const typedArray = new Uint8Array(e.target.result);
        try {
          const pdf = await pdfjsLib.getDocument(typedArray).promise;
          let fullText = '';
          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            fullText += pageText + '\n';
          }
          const records = parseTimeSheet(fullText, settings);
          setTimeRecords(records);
        } catch (error) {
          console.error('Error parsing PDF:', error);
          alert('Error parsing PDF. Please check the console for details.');
        } finally {
          setLoading(false);
        }
      };
      reader.readAsArrayBuffer(file);
    }
  };

  const totals = useMemo(() => {
    let totalWorked = 0;
    let totalOvertime = 0;
    timeRecords.forEach(record => {
      totalWorked += timeToMinutes(record.totalWorked);
      totalOvertime += timeToMinutes(record.overtime);
    });
    return {
      worked: formatMinutes(totalWorked),
      overtime: formatMinutes(totalOvertime),
    };
  }, [timeRecords]);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Leitor de Ponto Eletrônico</h1>
        <p>Importe o arquivo PDF do espelho de ponto.</p>
        <DragDropFileUpload onFileSelect={handleFileSelect} />
        {loading && <p>Lendo PDF...</p>}
      </header>
      <Settings settings={settings} onSettingsChange={setSettings} />
      <main>
        {timeRecords.length > 0 && (
          <>
            <div className="report-header">
              <h2>Registros de Ponto</h2>
              <div className="report-buttons">
                <button onClick={() => generateTxtReport(timeRecords, totals)}>Exportar para TXT</button>
                <button onClick={() => generatePdfReport(timeRecords, totals)}>Exportar para PDF</button>
              </div>
            </div>
            <table>
              {/* Table content remains the same */}
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Dia da Semana</th>
                  <th>Entradas/Saídas</th>
                  <th>Total Trabalhado</th>
                  <th>Horas Extras</th>
                  <th>Observação</th>
                </tr>
              </thead>
              <tbody>
                {timeRecords.map((record, index) => (
                  <tr key={index}>
                    <td>{record.date}</td>
                    <td>{record.dayOfWeek}</td>
                    <td>{record.entries.join(' | ')}</td>
                    <td>{record.totalWorked}</td>
                    <td>{record.overtime}</td>
                    <td>{record.observation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="totals-summary">
              <h3>Resumo Mensal</h3>
              <p><strong>Total de Horas Trabalhadas:</strong> {totals.worked}</p>
              <p><strong>Total de Horas Extras:</strong> {totals.overtime}</p>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
