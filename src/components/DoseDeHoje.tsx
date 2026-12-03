import { useState } from 'react';
import type { Lembrete } from '../services/prescriptions';
import { desfazerDose, hojeISO, registrarDose } from '../services/saude';

const agoraHHMM = () => new Date().toTimeString().slice(0, 5);

/** Confirma a dose de hoje com a hora em que a pessoa tomou, ou mostra quando foi (spec notificacoes-medicamentos, FR-14). */
export default function DoseDeHoje({ lembrete, onMudou }: { lembrete: Lembrete; onMudou: () => void }) {
  const [hora, setHora] = useState(agoraHHMM);
  const [salvando, setSalvando] = useState(false);
  const dose = { ref: lembrete.ref!, data: hojeISO(), horario: lembrete.horario! };

  const enviar = async (acao: () => Promise<unknown>) => {
    setSalvando(true);
    await acao().catch(() => {});
    setSalvando(false);
    onMudou();
  };

  if (lembrete.tomada) {
    return (
      <div className="flex items-center gap-2 text-xs">
        <span className="font-semibold px-2 py-1 rounded-md" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
          Tomada às {lembrete.tomada_as}
        </span>
        <button type="button" disabled={salvando} onClick={() => enviar(() => desfazerDose(dose))} className="underline" style={{ color: 'var(--muted-foreground)' }}>
          Desfazer
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <label className="sr-only" htmlFor={`hora-${dose.ref}-${dose.horario}`}>Hora em que tomou</label>
      <input
        id={`hora-${dose.ref}-${dose.horario}`}
        type="time"
        value={hora}
        onChange={e => setHora(e.target.value)}
        className="text-xs rounded-md px-2 py-1"
        style={{ border: '1px solid var(--border)', color: 'var(--foreground)' }}
      />
      <button
        type="button"
        disabled={salvando || !hora}
        onClick={() => enviar(() => registrarDose({ ...dose, tomada_as: hora }))}
        className="text-xs font-semibold px-3 py-1 rounded-md text-white disabled:opacity-60"
        style={{ background: 'var(--primary)' }}
      >
        Tomei
      </button>
    </div>
  );
}
