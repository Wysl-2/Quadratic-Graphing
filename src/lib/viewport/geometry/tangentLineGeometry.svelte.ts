import type { Viewport } from "#lib/viewport/viewport.svelte.ts";
import type { Line2D, Vector2 } from "#lib/viewport/types.ts";

import type { QuadraticModel } from "#lib/math/quadratic/quadraticModel.svelte.ts";

import { pointAlongLine } from "#lib/viewport/math.ts";

export class TangentLineGeometry {

    private readonly _viewport: Viewport;
    private readonly _quadratic: QuadraticModel;

    private _x: number = $state(0);

    get x(): number {
        return this._x;
    }

    set x(value: number) {
        if (!Number.isFinite(value)) {
            throw new RangeError("x must be finite.");
        }

        this._x = value;
    }

    constructor(
        viewport: Viewport,
        quadratic: QuadraticModel,
        x: number = 0
    ) {
        this._viewport = viewport;
        this._quadratic = quadratic;
        this.x = x;
    }

    readonly point: Vector2 = $derived.by(() => ({
        x: this.x,
        y: this._quadratic.evaluate(this.x)
    }));

    readonly slope: number = $derived.by(() =>
        this._quadratic.evaluateDerivative(this.x)
    );

    readonly worldLine: Line2D = $derived.by(() => {
        const range = this._viewport.xRange;

        return {
            start: pointAlongLine(
                this.point,
                this.slope,
                range.min - this.point.x
            ),
            end: pointAlongLine(
                this.point,
                this.slope,
                range.max - this.point.x
            )
        };
    });

    readonly line: Line2D = $derived.by(() => ({
        start: this._viewport.worldToViewport(this.worldLine.start),
        end: this._viewport.worldToViewport(this.worldLine.end)
    }));
}