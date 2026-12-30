import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Delete,
  Radio,
  RotateCcw,
  Send,
  Wifi,
} from 'lucide-react';

/**
 * LoRaInteractiveDemo
 * Interactive concept simulation of the dual-node ESP32 + SX1278 LoRa SOS <-> ACK flow.
 */
export function LoRaInteractiveDemo() {
  const [phase, setPhase] = useState('idle'); // 'idle' | 'tx_sos' | 'rx_sos' | 'tx_ack' | 'done'
  const [preset, setPreset] = useState('SOS: HELP');
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const triggerSos = () => {
    clearTimers();
    setPhase('tx_sos');
    timersRef.current.push(setTimeout(() => setPhase('rx_sos'), 850));
    timersRef.current.push(setTimeout(() => setPhase('tx_ack'), 1750));
    timersRef.current.push(setTimeout(() => setPhase('done'), 2650));
  };

  const reset = () => {
    clearTimers();
    setPhase('idle');
  };

  const presets = ['SOS: HELP', 'MEDICAL', 'LOW BATT'];

  const nodeAStatus =
    phase === 'idle'
      ? 'STANDBY'
      : phase === 'tx_sos'
      ? 'TX PACKET...'
      : phase === 'rx_sos' || phase === 'tx_ack'
      ? 'WAIT ACK...'
      : 'ACK RECEIVED';

  const nodeBStatus =
    phase === 'idle' || phase === 'tx_sos'
      ? 'LISTENING'
      : phase === 'rx_sos'
      ? 'SOS ALERT'
      : phase === 'tx_ack'
      ? 'TX ACK...'
      : 'CONFIRMED';

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#07090f] p-4 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 75% at 50% 45%, rgba(59,130,246,0.14), rgba(139,92,246,0.08) 45%, transparent 78%)',
        }}
      />

      {/* Top Controls Bar */}
      <div className="relative mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
            Preset:
          </span>
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPreset(p)}
              disabled={phase !== 'idle' && phase !== 'done'}
              className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                preset === p
                  ? 'border-blue-400/50 bg-blue-500/15 text-blue-100'
                  : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-zinc-200'
              } disabled:opacity-50`}
            >
              {p}
            </button>
          ))}
        </div>

        <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-zinc-500">
          Concept Simulation
        </span>
      </div>

      {/* Nodes Row */}
      <div className="relative grid grid-cols-1 items-center gap-3 sm:grid-cols-11 sm:gap-2">
        {/* Node A */}
        <div className="rounded-xl border border-white/10 bg-[#0d1018]/95 p-3 sm:col-span-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-blue-300">
              Node A (Sender)
            </span>
            <Radio className="h-3.5 w-3.5 text-blue-400" />
          </div>
          <div className="rounded-lg border border-blue-400/25 bg-[#04070d] p-2.5 font-mono text-[10.5px] leading-relaxed">
            <div className="flex justify-between text-blue-300/75">
              <span>OLED</span>
              <span>{phase === 'done' ? 'OK' : 'TX'}</span>
            </div>
            <div className="mt-1 font-semibold text-blue-100">&gt; {nodeAStatus}</div>
            <div className="mt-0.5 text-[9.5px] text-zinc-500">MSG: {preset}</div>
          </div>
        </div>

        {/* RF Link Bridge */}
        <div className="flex flex-col items-center justify-center py-2 sm:col-span-3">
          <div className="relative flex h-8 w-full max-w-[140px] items-center justify-center">
            <span className="h-px w-full bg-gradient-to-r from-blue-400/40 via-indigo-400/70 to-violet-400/40" />
            {phase === 'tx_sos' && (
              <motion.span
                initial={{ left: '5%', opacity: 0 }}
                animate={{ left: '92%', opacity: [0, 1, 1, 0] }}
                transition={{ duration: 0.85, ease: 'easeInOut' }}
                className="absolute h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-blue-300 shadow-[0_0_14px_#60a5fa]"
              />
            )}
            {phase === 'tx_ack' && (
              <motion.span
                initial={{ left: '92%', opacity: 0 }}
                animate={{ left: '5%', opacity: [0, 1, 1, 0] }}
                transition={{ duration: 0.85, ease: 'easeInOut' }}
                className="absolute h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-violet-300 shadow-[0_0_14px_#a78bfa]"
              />
            )}
          </div>
          <div className="flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-indigo-300">
            <Wifi className="h-3 w-3" />
            <span>
              {phase === 'tx_sos'
                ? 'SOS ->'
                : phase === 'tx_ack'
                ? '<- ACK'
                : phase === 'done'
                ? 'DELIVERED'
                : '433 MHz'}
            </span>
          </div>
        </div>

        {/* Node B */}
        <div className="rounded-xl border border-white/10 bg-[#0d1018]/95 p-3 sm:col-span-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-violet-300">
              Node B (Receiver)
            </span>
            <CheckCircle2
              className={`h-3.5 w-3.5 transition-colors ${
                phase === 'done' || phase === 'rx_sos' || phase === 'tx_ack'
                  ? 'text-emerald-400'
                  : 'text-violet-400/70'
              }`}
            />
          </div>
          <div className="rounded-lg border border-violet-400/25 bg-[#06040d] p-2.5 font-mono text-[10.5px] leading-relaxed">
            <div className="flex justify-between text-violet-300/75">
              <span>OLED</span>
              <span>{phase === 'done' ? 'ACKED' : 'RX'}</span>
            </div>
            <div className="mt-1 font-semibold text-violet-100">&gt; {nodeBStatus}</div>
            <div className="mt-0.5 text-[9.5px] text-zinc-500">
              {phase === 'rx_sos' || phase === 'tx_ack' || phase === 'done'
                ? `RECV: ${preset}`
                : 'WAITING...'}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
        <p className="text-[11.5px] text-zinc-400">
          {phase === 'done'
            ? 'Two-way handshake complete: SOS delivered and acknowledged.'
            : 'Tap Send SOS to simulate the wireless packet exchange and acknowledgement.'}
        </p>

        <div className="flex items-center gap-2">
          {phase !== 'idle' && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          )}
          <button
            type="button"
            onClick={triggerSos}
            disabled={phase === 'tx_sos' || phase === 'rx_sos' || phase === 'tx_ack'}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-4 py-1.5 text-xs font-medium text-white shadow-[0_8px_20px_-6px_rgba(99,102,241,0.65)] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send className="h-3 w-3" />
            <span>{phase === 'done' ? 'Send Again' : 'Send SOS'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Safe mathematical expression evaluator (shunting-yard algorithm — zero eval / Function).
 */
function evaluateMath(raw) {
  const cleaned = raw
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/\s+/g, '');

  if (!cleaned || !/^[0-9+\-*/().]+$/.test(cleaned)) {
    throw new Error('Invalid');
  }

  // Tokenize numbers (including unary minus) & operators
  const tokens = [];
  let i = 0;
  while (i < cleaned.length) {
    const ch = cleaned[i];
    const prev = tokens[tokens.length - 1];
    const isUnaryMinus =
      ch === '-' && (i === 0 || ['+', '-', '*', '/', '('].includes(prev));

    if (/[0-9.]/.test(ch) || isUnaryMinus) {
      let num = ch;
      i++;
      while (i < cleaned.length && /[0-9.]/.test(cleaned[i])) {
        num += cleaned[i++];
      }
      const parsed = Number(num);
      if (Number.isNaN(parsed)) throw new Error('Invalid');
      tokens.push(parsed);
    } else if ('+-*/()'.includes(ch)) {
      tokens.push(ch);
      i++;
    } else {
      throw new Error('Invalid');
    }
  }

  const prec = { '+': 1, '-': 1, '*': 2, '/': 2 };
  const output = [];
  const ops = [];

  for (const tok of tokens) {
    if (typeof tok === 'number') {
      output.push(tok);
    } else if (tok === '(') {
      ops.push(tok);
    } else if (tok === ')') {
      while (ops.length && ops[ops.length - 1] !== '(') output.push(ops.pop());
      if (!ops.length) throw new Error('Unbalanced');
      ops.pop();
    } else {
      while (ops.length && prec[ops[ops.length - 1]] >= prec[tok]) {
        output.push(ops.pop());
      }
      ops.push(tok);
    }
  }
  while (ops.length) {
    const op = ops.pop();
    if (op === '(') throw new Error('Unbalanced');
    output.push(op);
  }

  const stack = [];
  for (const tok of output) {
    if (typeof tok === 'number') {
      stack.push(tok);
    } else {
      const b = stack.pop();
      const a = stack.pop();
      if (a === undefined || b === undefined) throw new Error('Invalid');
      if (tok === '+') stack.push(a + b);
      if (tok === '-') stack.push(a - b);
      if (tok === '*') stack.push(a * b);
      if (tok === '/') {
        if (b === 0) return 'Cannot ÷ 0';
        stack.push(a / b);
      }
    }
  }
  if (stack.length !== 1 || !Number.isFinite(stack[0])) throw new Error('Invalid');
  return String(Number(stack[0].toFixed(8)));
}

/**
 * MatlabInteractiveDemo
 * Working dark-glass calculator inspired by Sarthak's MATLAB App Designer GUI Calculator.
 */
export function MatlabInteractiveDemo() {
  const [expr, setExpr] = useState('42 × 2 + 16');
  const [result, setResult] = useState('100');
  const exprRef = useRef('42 × 2 + 16');

  const keys = [
    ['C', '(', ')', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '−'],
    ['1', '2', '3', '+'],
    ['DEL', '0', '.', '='],
  ];

  const handlePress = (key) => {
    if (key === 'C') {
      exprRef.current = '';
      setExpr('');
      setResult('0');
      return;
    }
    if (key === 'DEL') {
      const next = exprRef.current.slice(0, -1);
      exprRef.current = next;
      setExpr(next);
      return;
    }
    if (key === '=') {
      try {
        const res = evaluateMath(exprRef.current || '0');
        setResult(res);
      } catch {
        setResult('Error');
      }
      return;
    }
    if (exprRef.current.length <= 24) {
      const next = exprRef.current + key;
      exprRef.current = next;
      setExpr(next);
    }
  };

  return (
    <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-[#07090f] p-4 sm:p-6">
      <div className="mb-3 flex w-full items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.16em] text-zinc-500">
        <span>calc_app.mlapp · Interactive Web Preview</span>
        <span>Try clicking keys</span>
      </div>

      <div className="w-full max-w-[300px] overflow-hidden rounded-2xl border border-white/12 bg-[#0c0e16] shadow-[0_20px_50px_-14px_rgba(0,0,0,0.8)]">
        {/* Display */}
        <div className="border-b border-white/[0.06] bg-black/30 px-4 py-3.5 text-right font-mono">
          <div className="min-h-[18px] truncate text-xs text-zinc-400">
            {expr || '0'}
          </div>
          <div className="mt-1 truncate text-2xl font-semibold tracking-tight text-white">
            {result}
          </div>
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-4 gap-1.5 p-3">
          {keys.flat().map((key) => {
            const isEquals = key === '=';
            const isOp = ['÷', '×', '−', '+'].includes(key);
            const isUtil = ['C', '(', ')', 'DEL'].includes(key);

            return (
              <button
                key={key}
                type="button"
                onClick={() => handlePress(key)}
                aria-label={key === 'DEL' ? 'Delete' : key}
                className={`flex h-10 items-center justify-center rounded-xl font-mono text-xs font-medium transition-all active:scale-95 ${
                  isEquals
                    ? 'bg-gradient-to-br from-blue-500 to-violet-500 text-white shadow-[0_6px_18px_-4px_rgba(99,102,241,0.7)] hover:brightness-110'
                    : isOp
                    ? 'border border-indigo-400/25 bg-indigo-500/12 text-indigo-200 hover:bg-indigo-500/20'
                    : isUtil
                    ? 'border border-white/[0.06] bg-white/[0.03] text-zinc-300 hover:bg-white/[0.08]'
                    : 'border border-white/[0.06] bg-white/[0.05] text-zinc-100 hover:bg-white/[0.1]'
                }`}
              >
                {key === 'DEL' ? <Delete className="h-3.5 w-3.5" /> : key}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
