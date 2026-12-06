import type { Viewport } from
        "#lib/viewport/viewport.svelte.ts";

import type { EvaluateFunction } from
        "#lib/math/quadratic/quadratic.ts";

export class FunctionGeometry {

    private readonly _viewport: Viewport;
    private readonly _evaluator: EvaluateFunction;

    private readonly MAX_SAMPLES = 100000;

    private _step: number = $state(0.1);

    get step(): number {
        return this._step;
    }

    set step(value: number) {
        if (!Number.isFinite(value) || value <= 0) {
            throw new RangeError(
                "Step must be finite and positive."
            );
        }

        this._step = value;
    }

    constructor(
        viewport: Viewport,
        evaluator: EvaluateFunction,
        step: number = 0.1
    ) {
        this._viewport = viewport;
        this._evaluator = evaluator;
        this.step = step;
    }

    readonly path: string = $derived.by(() =>
        this.createPath()
    );

    private createPath(): string {

        const range = this._viewport.xRange;
        const step = this.step;

        if (
            !Number.isFinite(range.min) ||
            !Number.isFinite(range.max) ||
            range.min >= range.max
        ) {
            return "";
        }

        const maxIndex = Math.floor(
            (range.max - range.min) / step
        );

        const sampleCount = maxIndex + 1;

        if (
            !Number.isFinite(sampleCount) ||
            sampleCount > this.MAX_SAMPLES
        ) {
            return "";
        }

        let d = "";
        let penDown = false;

        for (let n = 0; n <= maxIndex; n++) {

            const x = range.min + n * step;
            const y = this._evaluator(x);

            if (!Number.isFinite(y)) {
                penDown = false;
                continue;
            }

            const point =
                this._viewport.worldToViewport({ x, y });

            d += `${penDown ? " L" : " M"} ${point.x} ${point.y}`;

            penDown = true;
        }

        return d;
    }
}