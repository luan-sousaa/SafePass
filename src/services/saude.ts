import { request, useList, type MedicamentoSalvo } from './prescriptions';

// Contrato: agente/agents/specs/medicamentos-vacinas.md

export type Dependente = { id: number; nome: string; parentesco: string; data_nascimento: string | null };

export type MedicamentoManualIn = {
  medicamento: string;
  dose: string;
  posologia: string;
  inicio: string; // AAAA-MM-DD
  duracao_dias: number | null; // null = contínuo
  primeira_dose: string; // HH:MM; os horários contam a partir dela
  dependente_id: number | null;
};

export type VacinaIn = {
  nome: string;
  dose: string;
  data_aplicacao: string;
  proxima_dose: string | null;
  dependente_id: number | null;
  documento_id: number | null;
  compartilhado_assistente: boolean;
};

export type Vacina = VacinaIn & { id: number; criado_em: string };

const json = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

export const createMedication = (m: MedicamentoManualIn) => request<MedicamentoSalvo>('/api/medications', json('POST', m));
export const updateMedication = (id: number, campos: Partial<MedicamentoManualIn> & { encerrado_em?: string | null }) =>
  request<MedicamentoSalvo>(`/api/medications/${id}`, json('PATCH', campos));

/** Encerra (data) ou reabre (null) um medicamento: o manual pelo id, o da receita pela posição na receita. */
export function setEncerrado(med: MedicamentoSalvo, encerrado_em: string | null) {
  if (med.origem === 'manual') return updateMedication(med.id!, { encerrado_em });
  const indice = med.ref.split('-')[1]; // ref "r{receita_id}-{indice}"
  return request<unknown>(`/api/prescriptions/${med.receita_id}/medicamentos/${indice}`, json('PATCH', { encerrado_em }));
}

/** Marca a dose como tomada. `data` é o dia do horário avisado, não o de agora (EC-4). */
type Dose = { ref: string; data: string; horario: string };
export const registrarDose = (dose: Dose & { tomada_as?: string }) => request<unknown>('/api/doses', json('POST', dose));
export const desfazerDose = (dose: Dose) => request<unknown>('/api/doses', json('DELETE', dose));

export const createVaccine = (v: VacinaIn) => request<Vacina>('/api/vacinas', json('POST', v));
export const updateVaccine = (id: number, campos: Partial<VacinaIn>) => request<Vacina>(`/api/vacinas/${id}`, json('PATCH', campos));

export const useVacinas = (versao = 0) => useList<Vacina>('/api/vacinas', versao);
export const useDependentes = () => useList<Dependente>('/api/dependentes');

/** "2026-10-28" → "28/10/2026" */
export const dataBR = (iso: string) => iso.split('-').reverse().join('/');

/** Data de hoje no fuso local, em AAAA-MM-DD. */
export const hojeISO = () => new Date().toLocaleDateString('sv-SE');
