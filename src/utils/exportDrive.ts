import type { SteamAppData } from '../types';

function csvEscape(val: unknown): string {
  const str = String(val ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function generateSummaryReport(data: SteamAppData): string {
  const centro = data.meta.centro.trim() || 'No especificado';
  const aula = data.meta.aula.trim() || '5to Secundaria';
  const equipo = data.meta.equipo.trim() || 'Estudiantes STEAM';
  const fechaHoy = new Date().toLocaleDateString('es-DO');

  const totalEq = data.censo.length;
  const operativosEq = data.censo.filter((e) => e.estado === 'Funciona').length;
  const danadosEq = data.censo.filter((e) => e.estado === 'Dañado').length;
  const recuperablesEq = data.censo.filter((e) => e.recuperable === 'Sí').length;
  const pctDanados = totalEq > 0 ? Math.round((danadosEq / totalEq) * 100) : 0;

  const totalPerdidas = data.energia
    .reduce((acc, r) => acc + r.perdidas, 0)
    .toFixed(1);
  const totalGanadas = data.energia
    .reduce((acc, r) => acc + r.ganadas, 0)
    .toFixed(1);

  const promDocente =
    data.encuestas.length > 0
      ? (
          data.encuestas.reduce((acc, e) => acc + parseFloat(e.promedio), 0) /
          data.encuestas.length
        ).toFixed(2)
      : 'N/A';

  return `====================================================================
REPORTE OFICIAL STEAM: AULAS RESILIENTES Y CONECTADAS
====================================================================
Fecha de generación: ${fechaHoy}
Centro Educativo: ${centro}
Aula / Grado: ${aula}
Equipo Responsable: ${equipo}

1. RESULTADOS DEL CENSO DE CHATARRA (APÉNDICE A)
--------------------------------------------------------------------
- Total de equipos auditados: ${totalEq}
- Equipos operativos: ${operativosEq}
- Equipos dañados/detenidos: ${danadosEq} (${pctDanados}% del parque tecnológico)
- Equipos recuperables vía pasantía técnica: ${recuperablesEq}

2. PRUEBA DE ENERGÍA Y REPORTE DE HORAS GANADAS
--------------------------------------------------------------------
- Total horas de docencia perdidas por apagones: ${totalPerdidas} horas
- Total horas salvadas con «Clase a Oscuras» (Kiwix + Solar/Manivela): ${totalGanadas} horas

3. ENCUESTA DE PERCEPCIÓN DOCENTE (APÉNDICE B)
--------------------------------------------------------------------
- Docentes encuestados: ${data.encuestas.length}
- Índice de satisfacción y bienestar docente promedio: ${promDocente} / 4.00

4. DATOS LISTOS PARA EL PITCH DE 3 MINUTOS (DIRECCIÓN DISTRITAL)
--------------------------------------------------------------------
"Nuestros estudiantes auditaron el centro educativo y descubrieron que el ${pctDanados}% de los equipos están detenidos por fallas técnicas y perdemos ${totalPerdidas} horas de clase por cortes eléctricos. Con nuestra solución Aulas Resilientes (Servidor Kiwix + Respaldo Solar y Manivela), logramos rescatar ${recuperablesEq} equipos y salvar ${totalGanadas} horas efectivas de aprendizaje."
====================================================================`;
}

export function exportCsvForDrive(data: SteamAppData): string {
  const centro = (data.meta.centro.trim() || 'CentroEducativo').replace(
    /[^a-zA-Z0-9]/g,
    '_'
  );
  const aula = (data.meta.aula.trim() || '5toSec').replace(
    /[^a-zA-Z0-9]/g,
    '_'
  );
  const fecha = new Date().toISOString().split('T')[0];
  const filename = `AulasResilientes_${centro}_${aula}_${fecha}.csv`;

  let csv = '\uFEFF';
  csv += `PROYECTO STEAM: AULAS RESILIENTES Y CONECTADAS\n`;
  csv += `Centro Educativo,${csvEscape(data.meta.centro)},Aula,${csvEscape(
    data.meta.aula
  )},Equipo,${csvEscape(data.meta.equipo)},Fecha,${fecha}\n\n`;

  csv += `=== 1. CENSO DE CHATARRA ===\n`;
  csv += `Codigo_Equipo,Estado_General,Falla_Detectada,Recuperable_Pasantia\n`;
  if (data.censo.length === 0) {
    csv += `Sin registros,,,\n`;
  } else {
    data.censo.forEach((e) => {
      csv += `${csvEscape(e.codigo)},${csvEscape(e.estado)},${csvEscape(
        e.falla
      )},${csvEscape(e.recuperable)}\n`;
    });
  }
  csv += `\n`;

  csv += `=== 2. BITACORA DE ENERGIA Y HORAS GANADAS ===\n`;
  csv += `Fecha,Asignatura,Horas_Perdidas,Horas_Ganadas,Fuente_Respaldo,Observaciones\n`;
  if (data.energia.length === 0) {
    csv += `Sin registros,,,,,\n`;
  } else {
    data.energia.forEach((r) => {
      csv += `${csvEscape(r.fecha)},${csvEscape(r.asignatura)},${r.perdidas},${
        r.ganadas
      },${csvEscape(r.fuente)},${csvEscape(r.nota)}\n`;
    });
  }
  csv += `\n`;

  csv += `=== 3. ENCUESTA A LOS PROFES ===\n`;
  csv += `Docente_Area,P1_Continuidad,P2_Facilidad_Kiwix,P3_Bienestar_Docente,P4_Participacion,Promedio,Observaciones\n`;
  if (data.encuestas.length === 0) {
    csv += `Sin registros,,,,,,\n`;
  } else {
    data.encuestas.forEach((enc) => {
      csv += `${csvEscape(enc.docente)},${enc.p1},${enc.p2},${enc.p3},${
        enc.p4
      },${enc.promedio},${csvEscape(enc.obs)}\n`;
    });
  }

  downloadFile(csv, filename, 'text/csv;charset=utf-8;');
  return filename;
}

export function exportSummaryTxt(data: SteamAppData): string {
  const fecha = new Date().toISOString().split('T')[0];
  const filename = `Informe_Pitch_AulasResilientes_${fecha}.txt`;
  const content = generateSummaryReport(data);
  downloadFile(content, filename, 'text/plain;charset=utf-8;');
  return filename;
}

export async function copySummaryToClipboard(
  data: SteamAppData
): Promise<boolean> {
  const text = generateSummaryReport(data);
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    document.body.removeChild(textarea);
    return false;
  }
}
