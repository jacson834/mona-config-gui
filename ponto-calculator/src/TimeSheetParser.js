const parseTime = (timeStr) => {
    if (!timeStr || timeStr === '00:00') return null;
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
};

const formatMinutes = (totalMinutes) => {
    if (totalMinutes <= 0) return '00:00';
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
};

// Mapping from Portuguese day names (from PDF) to settings keys
const dayOfWeekMapping = {
    'Segunda-Feira': 'Segunda',
    'Terca-Feira': 'Terca',
    'Quarta-Feira': 'Quarta',
    'Quinta-Feira': 'Quinta',
    'Sexta-Feira': 'Sexta',
    'Sabado': 'Sabado',
    'Domingo': 'Domingo',
};

export const parseTimeSheet = (text, settings) => {
    const lines = text.split('\n');
    const records = [];
    const dateRegex = /(\d{2}\/\d{2}\/\d{4})/;

    lines.forEach(line => {
        if (dateRegex.test(line)) {
            const parts = line.trim().split(/\s+/);
            const date = parts[0];
            const dayOfWeekPDF = parts[1];
            const times = parts.slice(2, 6);

            const settingsDayKey = dayOfWeekMapping[dayOfWeekPDF] || 'Segunda'; // Fallback
            const expectedMinutes = (settings.workHours[settingsDayKey] || 0) * 60;

            if (times.every(t => t === '00:00') || line.includes('FALTA DE ENERGIA')) {
                records.push({
                    date,
                    dayOfWeek: dayOfWeekPDF,
                    entries: [],
                    totalWorked: '00:00',
                    overtime: '00:00',
                    observation: line.includes('FALTA DE ENERGIA') ? 'Falta de Energia' : 'N/A'
                });
                return;
            }

            const validTimes = times.map(parseTime).filter(t => t !== null);

            let totalMinutes = 0;
            if (validTimes.length === 2) {
                totalMinutes = validTimes[1] - validTimes[0];
            } else if (validTimes.length === 4) {
                const period1 = validTimes[1] - validTimes[0];
                const period2 = validTimes[3] - validTimes[2];
                totalMinutes = period1 + period2;
            }

            const overtimeMinutes = totalMinutes - expectedMinutes;

            records.push({
                date,
                dayOfWeek: dayOfWeekPDF,
                entries: times,
                totalWorked: formatMinutes(totalMinutes),
                overtime: formatMinutes(overtimeMinutes),
                observation: 'N/A'
            });
        }
    });

    return records;
};
