import jsPDF from 'jspdf';
import 'jspdf-autotable';

const generateTxtReport = (records, totals) => {
  let report = 'Relatório de Ponto\n\n';
  report += 'Data        | Dia da Semana   | Entradas/Saídas          | Total Trabalhado | Horas Extras\n';
  report += '------------------------------------------------------------------------------------------\n';

  records.forEach(record => {
    const entries = record.entries.join(', ') || 'N/A';
    report += `${record.date.padEnd(12)}| ${record.dayOfWeek.padEnd(16)}| ${entries.padEnd(25)}| ${record.totalWorked.padEnd(17)}| ${record.overtime}\n`;
  });

  report += '\n\nResumo Mensal\n';
  report += `Total de Horas Trabalhadas: ${totals.worked}\n`;
  report += `Total de Horas Extras: ${totals.overtime}\n`;

  const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'relatorio_ponto.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const generatePdfReport = (records, totals) => {
  const doc = new jsPDF();

  doc.text('Relatório de Ponto', 14, 16);

  const tableColumn = ["Data", "Dia da Semana", "Entradas/Saídas", "Total Trabalhado", "Horas Extras"];
  const tableRows = records.map(record => [
    record.date,
    record.dayOfWeek,
    record.entries.join(' | '),
    record.totalWorked,
    record.overtime
  ]);

  doc.autoTable({
    head: [tableColumn],
    body: tableRows,
    startY: 20,
  });

  const finalY = doc.autoTable.previous.finalY;
  doc.text('Resumo Mensal', 14, finalY + 10);
  doc.text(`Total de Horas Trabalhadas: ${totals.worked}`, 14, finalY + 16);
  doc.text(`Total de Horas Extras: ${totals.overtime}`, 14, finalY + 22);

  doc.save('relatorio_ponto.pdf');
};

export { generateTxtReport, generatePdfReport };
