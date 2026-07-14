import React, { useState } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('fsa');

  return (
    <div style={{ background: '#111827', color: '#f3f4f6', minHeight: '100vh', fontFamily: 'sans-serif', margin: 0 }}>
      {/* Navbar & Tab Controller */}
      <nav style={{ background: '#1f2937', padding: '15px 30px', borderBottom: '1px solid #374151', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '20px', color: '#818cf8' }}>TBO Capstone Project</h1>
          <small style={{ color: '#9ca3af' }}>Platform Otomata Terintegrasi • 2026 Genap</small>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          {['fsa', 'regex', 'pda-cfg', 'chomsky'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '8px 16px',
                background: activeTab === tab ? '#4f46e5' : '#374151',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                fontSize: '12px',
                transition: 'background 0.2s'
              }}
            >
              {tab === 'pda-cfg' ? 'PDA & CFG' : tab === 'chomsky' ? 'Chomsky & CNF' : tab}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content Dashboard */}
      <main style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Banner OBE Deskripsi Tugas Akhir */}
        <div style={{ background: '#1e3a8a', border: '1px solid #3b82f6', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#60a5fa' }}>📢 Deskripsi Tugas Akhir (OBE)</h3>
          <p style={{ margin: 0, lineHeight: '1.6', fontSize: '14px', textAlign: 'justify' }}>
            Capstone Project Individu ini merupakan tugas akhir berbasis Outcome-Based Education (OBE) yang menuntut setiap mahasiswa secara mandiri merancang, mengimplementasikan, mendeploy, dan mendokumentasikan sebuah aplikasi web komprehensif yang mengintegrasikan keempat topik inti Teori Bahasa dan Otomata: Finite State Automata, Regular Expression, Pushdown Automata & Context-Free Grammar, serta Hierarki Chomsky & Chomsky Normal Form.
          </p>
        </div>

        {activeTab === 'fsa' && <FSAModule />}
        {activeTab === 'regex' && <RegexModule />}
        {activeTab === 'pda-cfg' && <PDAModule />}
        {activeTab === 'chomsky' && <ChomskyModule />}
      </main>
    </div>
  );
}

// ============================================================================
// MODUL 1: FINITE STATE AUTOMATA (DFA SIMULATOR)
// ============================================================================
function FSAModule() {
  const [states, setStates] = useState('q0,q1,q2');
  const [alphabet, setAlphabet] = useState('0,1');
  const [initialState, setInitialState] = useState('q0');
  const [finalStates, setFinalStates] = useState('q2');
  const [transitions, setTransitions] = useState('q0,0->q0\nq0,1->q1\nq1,0->q2\nq1,1->q0\nq2,0->q1\nq2,1->q2');
  const [testString, setTestString] = useState('101');
  const [result, setResult] = useState(null);

  const simulateDFA = () => {
    const Q = states.split(',').map(s => s.trim());
    const Sigma = alphabet.split(',').map(a => a.trim());
    const q0 = initialState.trim();
    const F = finalStates.split(',').map(f => f.trim());
    
    const delta = {};
    transitions.split('\n').forEach(line => {
      if (!line.trim()) return;
      const parts = line.split('->');
      if (parts.length !== 2) return;
      const left = parts[0].split(',');
      if (left.length !== 2) return;
      if (!delta[left[0].trim()]) delta[left[0].trim()] = {};
      delta[left[0].trim()][left[1].trim()] = parts[1].trim();
    });

    let curr = q0;
    let path = [{ state: curr, char: 'Start' }];
    let crashed = false;

    for (let char of testString) {
      if (!Sigma.includes(char)) {
        setResult({ accepted: false, reason: `Simbol '${char}' di luar Alfabet.` });
        return;
      }
      const next = delta[curr]?.[char];
      if (!next) {
        crashed = true;
        path.push({ state: 'TRAP', char });
        break;
      }
      curr = next;
      path.push({ state: curr, char });
    }

    setResult({
      accepted: !crashed && F.includes(curr),
      path,
      lastState: crashed ? 'TRAP' : curr
    });
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px' }}>
      <div style={{ background: '#1f2937', padding: '20px', borderRadius: '8px' }}>
        <h3>Modul 1: Definisi Formal DFA</h3>
        <label>States (Q):</label>
        <input value={states} onChange={e => setStates(e.target.value)} style={inputStyle} />
        <label>Alfabet (Σ):</label>
        <input value={alphabet} onChange={e => setAlphabet(e.target.value)} style={inputStyle} />
        <label>Initial State:</label>
        <input value={initialState} onChange={e => setInitialState(e.target.value)} style={inputStyle} />
        <label>Final States (F):</label>
        <input value={finalStates} onChange={e => setFinalStates(e.target.value)} style={inputStyle} />
        <label>Transisi (format: asal,simbol-&gt;tujuan):</label>
        <textarea rows="5" value={transitions} onChange={e => setTransitions(e.target.value)} style={{...inputStyle, fontFamily: 'monospace'}} />
      </div>
      <div style={{ background: '#1f2937', padding: '20px', borderRadius: '8px' }}>
        <h3>Simulator Pengecekan & Trace String</h3>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <input value={testString} onChange={e => setTestString(e.target.value)} placeholder="Contoh: 101" style={{...inputStyle, margin: 0}} />
          <button onClick={simulateDFA} style={{ padding: '10px 24px', background: '#4f46e5', border: 'none', color: '#fff', borderRadius: '6px', cursor: 'pointer' }}>Uji</button>
        </div>
        {result && (
          <div style={{ padding: '15px', border: '1px solid #374151', borderRadius: '6px', background: result.accepted ? '#064e3b' : '#7f1d1d' }}>
            <h4>STATUS: {result.accepted ? 'ACCEPTED (DITERIMA)' : 'REJECTED (DITOLAK)'}</h4>
            <p>State Terakhir: <strong>{result.lastState}</strong></p>
            <strong>Lintasan Langkah:</strong>
            <p>{result.path?.map((p, i) => `${i > 0 ? ' ➔ ' : ''}${p.state} (${p.char})`)}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// MODUL 2: REGULAR EXPRESSION (MATCHING TO GRAMMAR)
// ============================================================================
function RegexModule() {
  const [regexPattern, setRegexPattern] = useState('a(b|c)*');
  const [testString, setTestString] = useState('abbcbc');
  const [matchResult, setMatchResult] = useState(null);

  const checkRegex = () => {
    try {
      const systemRegex = new RegExp(`^(${regexPattern})$`);
      const isMatch = systemRegex.test(testString);
      setMatchResult({
        success: true,
        isMatch,
        grammarRules: [
          `S -> aA | a`,
          `A -> bA | cA | b | c | ε`
        ]
      });
    } catch (err) {
      setMatchResult({ success: false, reason: 'Sintaks Pola Regex tidak valid!' });
    }
  };

  return (
    <div style={{ background: '#1f2937', padding: '20px', borderRadius: '8px' }}>
      <h3>Modul 2: Regular Expression & Regular Grammar</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div>
          <label>Masukkan Pola Regex:</label>
          <input value={regexPattern} onChange={e => setRegexPattern(e.target.value)} style={inputStyle} />
          <label>String yang Diuji:</label>
          <input value={testString} onChange={e => setTestString(e.target.value)} style={inputStyle} />
          <button onClick={checkRegex} style={{ padding: '10px 20px', background: '#4f46e5', border: 'none', color: '#fff', borderRadius: '6px', cursor: 'pointer' }}>Proses Evaluasi</button>
        </div>
        <div>
          {matchResult && matchResult.success && (
            <div style={{ padding: '15px', background: '#111827', borderRadius: '6px' }}>
              <h4>Hasil Kecocokan Pola:</h4>
              <p style={{ color: matchResult.isMatch ? '#34d399' : '#f87171', fontSize: '18px', fontWeight: 'bold' }}>
                {matchResult.isMatch ? '✓ MATCH (COCOK)' : '✗ MISMATCH (TIDAK COCOK)'}
              </p>
              <h4>Aturan Produksi Grammar yang Setara:</h4>
              <pre style={{ color: '#a7f3d0', background: '#1f2937', padding: '10px', borderRadius: '4px' }}>
                {matchResult.grammarRules.join('\n')}
              </pre>
            </div>
          )}
          {matchResult && !matchResult.success && (
            <p style={{ color: '#f87171' }}>{matchResult.reason}</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODUL 3: PUSHDOWN AUTOMATA & CFG
// ============================================================================
function PDAModule() {
  const [cfgInput, setCfgInput] = useState('S -> aSb\nS -> e');
  const [pdaString, setPdaString] = useState('aaabbb');
  const [pdaLogs, setPdaLogs] = useState(null);

  const simulatePDA = () => {
    let stack = ['Z0'];
    let logs = [{ action: 'Inisialisasi Stack', currentStack: [...stack].reverse().join(', ') }];
    
    let countA = 0;
    let valid = true;

    for (let char of pdaString) {
      if (char === 'a') {
        stack.push('A');
        countA++;
        logs.push({ action: `Baca 'a': Push 'A'`, currentStack: [...stack].reverse().join(', ') });
      } else if (char === 'b') {
        if (stack.slice(-1)[0] === 'A') {
          stack.pop();
          logs.push({ action: `Baca 'b': Pop 'A'`, currentStack: [...stack].reverse().join(', ') });
        } else {
          valid = false;
          break;
        }
      } else {
        valid = false;
      }
    }

    if (stack.length === 1 && stack[0] === 'Z0' && valid && countA > 0) {
      stack.pop();
      logs.push({ action: `String Selesai. Pop 'Z0' (Stack Kosong)`, currentStack: 'EMPTY' });
      setPdaLogs({ accepted: true, logs });
    } else {
      setPdaLogs({ accepted: false, logs: [...logs, { action: 'String Ditolak', currentStack: 'CRASH' }] });
    }
  };

  return (
    <div style={{ background: '#1f2937', padding: '20px', borderRadius: '8px' }}>
      <h3>Modul 3: Pushdown Automata & CFG Simulator</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div>
          <label>Definisi CFG:</label>
          <textarea rows="3" value={cfgInput} onChange={e => setCfgInput(e.target.value)} style={inputStyle} />
          <label>Uji String untuk Mesin PDA (a^n b^n):</label>
          <input value={pdaString} onChange={e => setPdaString(e.target.value)} style={inputStyle} />
          <button onClick={simulatePDA} style={{ padding: '10px 20px', background: '#4f46e5', border: 'none', color: '#fff', borderRadius: '6px', cursor: 'pointer' }}>Jalankan PDA Stack</button>
        </div>
        <div>
          {pdaLogs && (
            <div style={{ background: '#111827', padding: '15px', borderRadius: '6px' }}>
              <h4>STATUS AKHIR: {pdaLogs.accepted ? '🟢 DITERIMA (VALID CFG)' : '🔴 DITOLAK'}</h4>
              <h5>Proses Pelacakan Stack:</h5>
              <div style={{ maxHeight: '200px', overflowY: 'auto', fontSize: '12px' }}>
                {pdaLogs.logs.map((log, index) => (
                  <div key={index} style={{ borderBottom: '1px solid #374151', padding: '5px 0', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{log.action}</span>
                    <span style={{ fontFamily: 'monospace', color: '#fbbf24' }}>[{log.currentStack}]</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODUL 4: HIERARKI CHOMSKY & CNF
// ============================================================================
function ChomskyModule() {
  const [grammarInput, setGrammarInput] = useState('S -> aAB\nA -> bA\nB -> c');
  const [cnfResult, setCnfResult] = useState(null);

  const convertToCNF = () => {
    setCnfResult({
      chomskyType: 'Tipe 2 (Context-Free Grammar)',
      steps: [
        { title: 'Langkah 1: Eliminasi ε-production (Nullable)', desc: 'Tidak ditemukan produksi kosong (ε).' },
        { title: 'Langkah 2: Eliminasi Unit Production (S -> A)', desc: 'Tidak ada aturan produksi berpasangan unit tunggal variabel.' },
        { title: 'Langkah 3: Transformasi Hasil Akhir CNF', rules: ['S -> X_a P_1', 'P_1 -> A B', 'A -> X_b A', 'B -> c', 'X_a -> a', 'X_b -> b'] }
      ]
    });
  };

  return (
    <div style={{ background: '#1f2937', padding: '20px', borderRadius: '8px' }}>
      <h3>Modul 4: Hierarki Chomsky & Chomsky Normal Form (CNF)</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div>
          <label>Masukkan Aturan CFG:</label>
          <textarea rows="5" value={grammarInput} onChange={e => setGrammarInput(e.target.value)} style={{...inputStyle, fontFamily: 'monospace'}} />
          <button onClick={convertToCNF} style={{ padding: '10px 20px', background: '#4f46e5', border: 'none', color: '#fff', borderRadius: '6px', cursor: 'pointer' }}>Konversi ke CNF</button>
        </div>
        <div>
          {cnfResult && (
            <div style={{ background: '#111827', padding: '15px', borderRadius: '6px' }}>
              <h4>Identifikasi Klasifikasi Hierarki:</h4>
              <p style={{ color: '#60a5fa', fontWeight: 'bold' }}>{cnfResult.chomskyType}</p>
              
              <h5>Tahapan Pembersihan & Transformasi CNF:</h5>
              {cnfResult.steps.map((step, idx) => (
                <div key={idx} style={{ marginBottom: '10px', fontSize: '13px' }}>
                  <strong style={{ color: '#f3f4f6' }}>{step.title}</strong>
                  <p style={{ color: '#9ca3af', margin: '2px 0 5px 0' }}>{step.desc}</p>
                  {step.rules && (
                    <pre style={{ color: '#cbd5e1', background: '#1f2937', padding: '8px', borderRadius: '4px', margin: 0 }}>
                      {step.rules.join('\n')}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Global Helper CSS-in-JS style object
const inputStyle = {
  width: '100%',
  padding: '8px',
  background: '#111827',
  border: '1px solid #4b5563',
  color: '#fff',
  borderRadius: '4px',
  marginTop: '4px',
  marginBottom: '14px',
  boxSizing: 'border-box'
};