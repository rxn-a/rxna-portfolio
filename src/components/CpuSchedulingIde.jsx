import { useMemo, useState } from 'react';
import { Play, Plus, RotateCcw, Trash2 } from 'lucide-react';

const DEFAULT_PROCESSES = [
  { id: 'P1', arrival: 0, burst: 5 },
  { id: 'P2', arrival: 1, burst: 3 },
  { id: 'P3', arrival: 2, burst: 8 },
  { id: 'P4', arrival: 3, burst: 6 }
];

const BLOCK_COLORS = ['#6d28d9', '#be123c', '#0f766e', '#b45309', '#4338ca', '#db2777'];

function runFcfs(processes) {
  const ordered = [...processes]
    .map((p, idx) => ({ ...p, order: idx }))
    .sort((a, b) => a.arrival - b.arrival || a.order - b.order);

  let currentTime = 0;
  const gantt = [];
  const results = [];

  for (const proc of ordered) {
    if (currentTime < proc.arrival) {
      gantt.push({ id: 'IDLE', start: currentTime, end: proc.arrival, isIdle: true });
      currentTime = proc.arrival;
    }
    const start = currentTime;
    const end = start + proc.burst;
    currentTime = end;

    const turnaround = end - proc.arrival;
    const waiting = turnaround - proc.burst;
    gantt.push({ id: proc.id, start, end, isIdle: false });
    results.push({ ...proc, completion: end, turnaround, waiting });
  }

  return { gantt, results };
}

function runRoundRobin(processes, quantum) {
  const q = Math.max(1, Number(quantum) || 1);
  const ordered = [...processes]
    .map((p, idx) => ({ ...p, order: idx, remaining: p.burst }))
    .sort((a, b) => a.arrival - b.arrival || a.order - b.order);

  const n = ordered.length;
  const gantt = [];
  const results = [];
  const queue = [];
  let nextIdx = 0;
  let currentTime = 0;

  while (results.length < n) {
    if (queue.length === 0 && nextIdx < n && ordered[nextIdx].arrival > currentTime) {
      gantt.push({ id: 'IDLE', start: currentTime, end: ordered[nextIdx].arrival, isIdle: true });
      currentTime = ordered[nextIdx].arrival;
    }

    while (nextIdx < n && ordered[nextIdx].arrival <= currentTime) {
      queue.push(ordered[nextIdx]);
      nextIdx++;
    }

    if (queue.length === 0) break;

    const proc = queue.shift();
    const slice = Math.min(q, proc.remaining);
    const start = currentTime;
    const end = start + slice;
    currentTime = end;
    proc.remaining -= slice;

    gantt.push({ id: proc.id, start, end, isIdle: false });

    while (nextIdx < n && ordered[nextIdx].arrival <= currentTime) {
      queue.push(ordered[nextIdx]);
      nextIdx++;
    }

    if (proc.remaining > 0) {
      queue.push(proc);
    } else {
      const turnaround = end - proc.arrival;
      const waiting = turnaround - proc.burst;
      results.push({
        id: proc.id,
        arrival: proc.arrival,
        burst: proc.burst,
        order: proc.order,
        completion: end,
        turnaround,
        waiting
      });
    }
  }

  results.sort((a, b) => a.order - b.order);
  return { gantt, results };
}

const PYTHON_SNIPPET = `# CPU Scheduling Simulator (FCFS & Round Robin)
# Replace with your exact Python implementation from your OS subject if desired.

def fcfs(processes):
    processes.sort(key=lambda p: p["arrival"])
    time = 0
    for p in processes:
        time = max(time, p["arrival"])
        p["completion"] = time + p["burst"]
        p["turnaround"] = p["completion"] - p["arrival"]
        p["waiting"] = p["turnaround"] - p["burst"]
        time = p["completion"]
    return processes

def round_robin(processes, quantum):
    queue = []
    time = 0
    # Execute each process in slices of \`quantum\` and record Gantt intervals
    ...`;

export default function CpuSchedulingIde() {
  const [algorithm, setAlgorithm] = useState('RR');
  const [quantum, setQuantum] = useState(2);
  const [processes, setProcesses] = useState(DEFAULT_PROCESSES);
  const [inputMode, setInputMode] = useState('table'); // 'table' | 'raw' | 'python'
  const [rawText, setRawText] = useState('P1, 0, 5\nP2, 1, 3\nP3, 2, 8\nP4, 3, 6');
  const [rawError, setRawError] = useState('');
  const [runSeed, setRunSeed] = useState(0);

  const syncRawFromTable = (rows) => {
    setRawText(rows.map((r) => `${r.id}, ${r.arrival}, ${r.burst}`).join('\n'));
  };

  const handleRowChange = (index, field, value) => {
    const updated = processes.map((row, i) => {
      if (i !== index) return row;
      if (field === 'id') return { ...row, id: value };
      const parsed = Math.max(field === 'burst' ? 1 : 0, Number(value) || 0);
      return { ...row, [field]: parsed };
    });
    setProcesses(updated);
    syncRawFromTable(updated);
  };

  const handleAddRow = () => {
    const nextNum = processes.length + 1;
    const updated = [...processes, { id: `P${nextNum}`, arrival: 0, burst: 4 }];
    setProcesses(updated);
    syncRawFromTable(updated);
  };

  const handleRemoveRow = (index) => {
    if (processes.length <= 1) return;
    const updated = processes.filter((_, i) => i !== index);
    setProcesses(updated);
    syncRawFromTable(updated);
  };

  const handleRawChange = (text) => {
    setRawText(text);
    const lines = text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const parsed = [];
    for (const line of lines) {
      const parts = line.split(/[,\s]+/).filter(Boolean);
      if (parts.length < 3) {
        setRawError('Each line must be: ProcessID, ArrivalTime, BurstTime (e.g. P1, 0, 5)');
        return;
      }
      const arrival = Number(parts[1]);
      const burst = Number(parts[2]);
      if (Number.isNaN(arrival) || Number.isNaN(burst) || arrival < 0 || burst < 1) {
        setRawError('Arrival must be >= 0 and Burst Time must be >= 1.');
        return;
      }
      parsed.push({ id: parts[0], arrival, burst });
    }

    if (parsed.length === 0) {
      setRawError('Enter at least one process.');
      return;
    }

    setRawError('');
    setProcesses(parsed);
  };

  const handleReset = () => {
    setProcesses(DEFAULT_PROCESSES);
    syncRawFromTable(DEFAULT_PROCESSES);
    setRawError('');
    setQuantum(2);
    setRunSeed((s) => s + 1);
  };

  const simulation = useMemo(() => {
    void runSeed;
    return algorithm === 'FCFS' ? runFcfs(processes) : runRoundRobin(processes, quantum);
  }, [algorithm, processes, quantum, runSeed]);

  const avgWaiting = (
    simulation.results.reduce((sum, r) => sum + r.waiting, 0) / simulation.results.length
  ).toFixed(2);
  const avgTurnaround = (
    simulation.results.reduce((sum, r) => sum + r.turnaround, 0) / simulation.results.length
  ).toFixed(2);
  const totalTime =
    simulation.gantt.length > 0 ? simulation.gantt[simulation.gantt.length - 1].end : 0;

  const colorMap = {};
  processes.forEach((p, idx) => {
    colorMap[p.id] = BLOCK_COLORS[idx % BLOCK_COLORS.length];
  });

  return (
    <div className="ide-shell">
      <div className="ide-topbar">
        <div>
          <strong style={{ fontSize: '0.98rem' }}>CPU Scheduling Simulator IDE</strong>
          <span style={{ display: 'block', fontSize: '0.78rem', color: '#cbbfe6' }}>
            First-Come, First-Served (FCFS) &amp; Round Robin (RR) • W3Schools-style Live I/O
          </span>
        </div>

        <div className="ide-controls">
          <label style={{ fontSize: '0.82rem', color: '#e6def8' }}>
            Algorithm:{' '}
            <select
              className="ide-select"
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value)}
            >
              <option value="FCFS">FCFS (Non-preemptive)</option>
              <option value="RR">Round Robin (Preemptive)</option>
            </select>
          </label>

          {algorithm === 'RR' && (
            <label style={{ fontSize: '0.82rem', color: '#e6def8' }}>
              Quantum:{' '}
              <input
                type="number"
                min={1}
                max={20}
                className="ide-num-input"
                style={{ width: 64 }}
                value={quantum}
                onChange={(e) => setQuantum(Math.max(1, Number(e.target.value) || 1))}
              />
            </label>
          )}

          <button
            type="button"
            className="btn btn-primary"
            style={{ padding: '8px 14px', fontSize: '0.85rem' }}
            onClick={() => setRunSeed((s) => s + 1)}
          >
            <Play size={14} /> Run
          </button>

          <button
            type="button"
            className="btn btn-white-outline"
            style={{ padding: '8px 12px', fontSize: '0.84rem' }}
            onClick={handleReset}
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      <div className="ide-split">
        <div className="ide-pane ide-pane-left">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div className="ide-tabs">
              <button
                type="button"
                className={`ide-tab ${inputMode === 'table' ? 'active' : ''}`}
                onClick={() => setInputMode('table')}
              >
                Table Input
              </button>
              <button
                type="button"
                className={`ide-tab ${inputMode === 'raw' ? 'active' : ''}`}
                onClick={() => setInputMode('raw')}
              >
                Text Input Box
              </button>
              <button
                type="button"
                className={`ide-tab ${inputMode === 'python' ? 'active' : ''}`}
                onClick={() => setInputMode('python')}
              >
                Python Logic
              </button>
            </div>

            {inputMode === 'table' && (
              <button type="button" className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={handleAddRow}>
                <Plus size={14} /> Add Process
              </button>
            )}
          </div>

          {inputMode === 'table' && (
            <div style={{ overflowX: 'auto' }}>
              <table className="process-table">
                <thead>
                  <tr>
                    <th>Process</th>
                    <th>Arrival Time</th>
                    <th>Burst Time</th>
                    <th aria-label="Remove" />
                  </tr>
                </thead>
                <tbody>
                  {processes.map((proc, index) => (
                    <tr key={`${proc.id}-${index}`}>
                      <td>
                        <input
                          value={proc.id}
                          onChange={(e) => handleRowChange(index, 'id', e.target.value)}
                          aria-label={`Process ID row ${index + 1}`}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min={0}
                          value={proc.arrival}
                          onChange={(e) => handleRowChange(index, 'arrival', e.target.value)}
                          aria-label={`Arrival time row ${index + 1}`}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min={1}
                          value={proc.burst}
                          onChange={(e) => handleRowChange(index, 'burst', e.target.value)}
                          aria-label={`Burst time row ${index + 1}`}
                        />
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => handleRemoveRow(index)}
                          style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: '#be123c'
                          }}
                          title="Remove process"
                        >
                          <Trash2 size={15} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {inputMode === 'raw' && (
            <div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                Format per line: <code>ProcessID, ArrivalTime, BurstTime</code>
              </p>
              <textarea
                value={rawText}
                onChange={(e) => handleRawChange(e.target.value)}
                style={{
                  width: '100%',
                  minHeight: 220,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.88rem',
                  padding: 14,
                  borderRadius: 10,
                  border: '1px solid var(--border-strong)',
                  background: '#181028',
                  color: '#f5f0ff'
                }}
              />
              {rawError && (
                <p style={{ color: '#be123c', fontSize: '0.82rem', marginTop: 6 }}>{rawError}</p>
              )}
            </div>
          )}

          {inputMode === 'python' && (
            <pre
              style={{
                margin: 0,
                padding: 16,
                borderRadius: 10,
                background: '#181028',
                color: '#ede9fe',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                lineHeight: 1.6,
                maxWidth: '100%',
                overflowX: 'auto',
                boxSizing: 'border-box'
              }}
            >
              <code>{PYTHON_SNIPPET}</code>
            </pre>
          )}
        </div>

        <div className="ide-pane ide-pane-right">
          <div>
            <strong style={{ fontSize: '0.92rem', display: 'block', marginBottom: 8 }}>
              Gantt Chart Output ({algorithm === 'FCFS' ? 'FCFS' : `Round Robin, Q = ${quantum}`})
            </strong>
            <div className="gantt-track">
              {simulation.gantt.map((block, index) => {
                const duration = block.end - block.start;
                return (
                  <div
                    key={`${block.id}-${index}`}
                    className="gantt-block"
                    title={`${block.id}: ${block.start}ms – ${block.end}ms (${duration}ms)`}
                    style={{
                      flex: `${duration} 0 auto`,
                      background: block.isIdle ? '#94a3b8' : colorMap[block.id] || '#6d28d9'
                    }}
                  >
                    <span>{block.id}</span>
                    <span className="gantt-time">{block.start}</span>
                    {index === simulation.gantt.length - 1 && (
                      <span className="gantt-end">{block.end}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="metrics-summary">
            <div className="metric-pill">
              <span>Avg Waiting Time</span>
              <strong>{avgWaiting} ms</strong>
            </div>
            <div className="metric-pill">
              <span>Avg Turnaround Time</span>
              <strong>{avgTurnaround} ms</strong>
            </div>
            <div className="metric-pill">
              <span>Total Execution</span>
              <strong>{totalTime} ms</strong>
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="process-table">
              <thead>
                <tr>
                  <th>Process</th>
                  <th>Arrival</th>
                  <th>Burst</th>
                  <th>Completion</th>
                  <th>Turnaround</th>
                  <th>Waiting</th>
                </tr>
              </thead>
              <tbody>
                {simulation.results.map((row) => (
                  <tr key={row.id}>
                    <td><strong>{row.id}</strong></td>
                    <td>{row.arrival}</td>
                    <td>{row.burst}</td>
                    <td>{row.completion}</td>
                    <td>{row.turnaround}</td>
                    <td>{row.waiting}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
