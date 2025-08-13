import { parseTimeSheet } from './TimeSheetParser';

const mockSettings = {
  workHours: {
    Segunda: 8,
    Terca: 8,
    Quarta: 8,
    Quinta: 8,
    Sexta: 8,
    Sabado: 4,
    Domingo: 0,
  },
};

describe('TimeSheetParser', () => {
  it('should correctly parse a standard work day and calculate overtime', () => {
    const text = '02/07/2025 Quarta-Feira 07:09 17:19 00:00 00:00';
    const records = parseTimeSheet(text, mockSettings);
    expect(records.length).toBe(1);
    expect(records[0].date).toBe('02/07/2025');
    expect(records[0].totalWorked).toBe('10:10'); // 17:19 - 07:09 = 10h 10m
    expect(records[0].overtime).toBe('02:10');    // 10h 10m - 8h = 2h 10m
  });

  it('should correctly parse a day with a lunch break', () => {
    const text = '15/07/2025 Terca-Feira 07:03 13:00 18:35 20:39';
    const records = parseTimeSheet(text, mockSettings);
    expect(records.length).toBe(1);
    expect(records[0].totalWorked).toBe('08:01'); // (13:00 - 07:03) + (20:39 - 18:35) = 5h57m + 2h4m = 8h 1m
    expect(records[0].overtime).toBe('00:01');    // 8h 1m - 8h = 0h 1m
  });

  it('should handle days with zero work hours', () => {
    const text = '05/07/2025 Sabado 00:00 00:00 00:00 00:00';
    const records = parseTimeSheet(text, mockSettings);
    expect(records.length).toBe(1);
    expect(records[0].totalWorked).toBe('00:00');
    expect(records[0].overtime).toBe('00:00');
  });

  it('should handle observations like "FALTA DE ENERGIA"', () => {
    const text = '06/07/2025 Domingo Justificativa: FALTA DE ENERGIA';
    const records = parseTimeSheet(text, mockSettings);
    expect(records.length).toBe(1);
    expect(records[0].totalWorked).toBe('00:00');
    expect(records[0].overtime).toBe('00:00');
    expect(records[0].observation).toBe('Falta de Energia');
  });

  it('should calculate overtime correctly for a Saturday', () => {
    const text = '12/07/2025 Sabado 08:00 13:00 00:00 00:00'; // 5 hours worked
    const records = parseTimeSheet(text, mockSettings);
    expect(records.length).toBe(1);
    expect(records[0].totalWorked).toBe('05:00');
    expect(records[0].overtime).toBe('01:00'); // 5h - 4h (Sabado) = 1h
  });

  it('should handle multiple lines of input', () => {
    const text = `
      02/07/2025 Quarta-Feira 07:09 17:19 00:00 00:00
      Some other random text line
      12/07/2025 Sabado 08:00 13:00 00:00 00:00
    `;
    const records = parseTimeSheet(text, mockSettings);
    expect(records.length).toBe(2);
    expect(records[0].totalWorked).toBe('10:10');
    expect(records[1].overtime).toBe('01:00');
  });
});
