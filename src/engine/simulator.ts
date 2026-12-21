import { chipId, chipPorts, GATES, isGate, pinsOf } from './parts';
import type { ChipResolver, Circuit, Part } from './types';

interface Gate {
  inputs: number[];
  output: number;
  fn: (inputs: number[]) => number;
}

/** A switch, button or clock on the top level of the circuit or inside a chip. */
interface Source {
  path: string;
  part: Part;
  signal: number;
}

/**
 * Flattens a circuit (chips included) into gates and signals, then propagates
 * changes one gate at a time until nothing else changes.
 *
 * Pins are addressed by path: `partId/innerPartId:o0` is output 0 of a part
 * inside a chip instance.
 */
export class Simulator {
  private gates: Gate[] = [];
  private sources: Source[] = [];
  /** Signal 0 is the constant low used by unconnected inputs. */
  private keys: string[] = [''];
  private values: number[] = [0];
  private pins = new Map<string, number>();
  private fanout: number[][] = [];
  /** Input or pass-through pin -> the pin that drives it. */
  private alias = new Map<string, string>();
  private signalOf = new Map<string, number>();
  private queue: number[] = [];
  private queued = new Set<number>();
  /** True when the last propagation hit the step limit (the circuit oscillates). */
  unstable = false;

  private clockLevel = 0;

  constructor(circuit: Circuit, resolve: ChipResolver, previous?: Simulator) {
    const pending: { key: string; path: string }[] = [];
    this.build(circuit, resolve, '', pending, new Set());
    for (const { key } of pending) this.pins.set(key, this.follow(key));
    // Gate inputs were recorded as pin keys; turn them into signal numbers.
    this.gates.forEach((gate, i) => {
      gate.inputs = gate.inputs.map((_, pin) => this.follow(`${this.gatePaths[i]}:i${pin}`));
      for (const signal of gate.inputs) (this.fanout[signal] ??= []).push(i);
    });

    if (previous) {
      // Keep the state of memories while the circuit is being edited.
      this.clockLevel = previous.clockLevel;
      for (let s = 1; s < this.keys.length; s++) {
        const old = previous.signalOf.get(this.keys[s]);
        if (old !== undefined) this.values[s] = previous.values[old];
      }
    }
    for (const source of this.sources) {
      if (source.part.type === 'switch') this.values[source.signal] = source.part.on ? 1 : 0;
      else if (source.part.type === 'clock') this.values[source.signal] = this.clockLevel;
    }
    this.gates.forEach((_, i) => this.enqueue(i));
    this.propagate();
  }

  private gatePaths: string[] = [];

  private build(
    circuit: Circuit,
    resolve: ChipResolver,
    prefix: string,
    pending: { key: string; path: string }[],
    stack: Set<string>,
  ): void {
    for (const wire of circuit.wires) {
      this.alias.set(`${prefix}${wire.to.part}:i${wire.to.pin}`, `${prefix}${wire.from.part}:o${wire.from.pin}`);
    }
    for (const part of circuit.parts) {
      const path = prefix + part.id;
      const pins = pinsOf(part, resolve);
      pins.inputs.forEach((_, i) => pending.push({ key: `${path}:i${i}`, path }));
      const id = chipId(part.type);
      if (id !== undefined) {
        const chip = resolve(id);
        if (!chip || stack.has(id)) continue;
        const ports = chipPorts(chip);
        // Outer input pin drives the inner switch; inner LED drives the outer output pin.
        ports.inputs.forEach((inner, i) => this.alias.set(`${path}/${inner.id}:o0`, `${path}:i${i}`));
        ports.outputs.forEach((inner, i) => {
          this.alias.set(`${path}:o${i}`, `${path}/${inner.id}:i0`);
          pending.push({ key: `${path}:o${i}`, path });
        });
        for (const inner of ports.inputs) pending.push({ key: `${path}/${inner.id}:o0`, path });
        this.build(chip.circuit, resolve, `${path}/`, pending, new Set(stack).add(id));
      } else if (isGate(part.type)) {
        this.gatePaths.push(path);
        this.gates.push({ inputs: pins.inputs.map(() => 0), output: this.signal(`${path}:o0`), fn: GATES[part.type] });
      } else if (pins.outputs.length && !this.alias.has(`${path}:o0`)) {
        this.sources.push({ path, part, signal: this.signal(`${path}:o0`) });
      }
    }
  }

  private signal(key: string): number {
    const signal = this.keys.length;
    this.keys.push(key);
    this.values.push(0);
    this.pins.set(key, signal);
    this.signalOf.set(key, signal);
    return signal;
  }

  /** Follows wires and chip boundaries back to the signal that drives a pin. */
  private follow(key: string): number {
    const seen = new Set<string>();
    let current: string | undefined = key;
    while (current !== undefined && !seen.has(current)) {
      const signal = this.signalOf.get(current);
      if (signal !== undefined) return signal;
      seen.add(current);
      current = this.alias.get(current);
    }
    return 0;
  }

  private enqueue(gate: number): void {
    if (this.queued.has(gate)) return;
    this.queued.add(gate);
    this.queue.push(gate);
  }

  private set(signal: number, value: number): void {
    if (this.values[signal] === value) return;
    this.values[signal] = value;
    for (const gate of this.fanout[signal] ?? []) this.enqueue(gate);
  }

  private propagate(): void {
    const limit = this.gates.length * 50 + 100;
    let head = 0;
    while (head < this.queue.length && head < limit) {
      const index = this.queue[head++];
      this.queued.delete(index);
      const gate = this.gates[index];
      this.set(gate.output, gate.fn(gate.inputs.map((s) => this.values[s])));
    }
    this.unstable = head < this.queue.length;
    this.queue = [];
    this.queued.clear();
  }

  /** Sets the output of a switch or button, addressed by its path. */
  setSource(path: string, on: boolean): void {
    const source = this.sources.find((s) => s.path === path);
    if (!source) return;
    this.set(source.signal, on ? 1 : 0);
    this.propagate();
  }

  /** Flips every clock in the circuit. */
  tick(): void {
    this.clockLevel ^= 1;
    for (const source of this.sources) {
      if (source.part.type === 'clock') this.set(source.signal, this.clockLevel);
    }
    this.propagate();
  }

  /** Current level of a pin, e.g. `pin('g1', 'o', 0)`. */
  pin(path: string, side: 'i' | 'o', index: number): number {
    const signal = this.pins.get(`${path}:${side}${index}`);
    return signal === undefined ? 0 : this.values[signal];
  }
}
