import type { Quadratic } from "#lib/math/quadratic/quadratic.ts";

import { evaluateQuadratic } from "#lib/math/quadratic/quadratic.ts";
import { evaluateQuadraticDerivative } from "#lib/math/quadratic/differentiation.ts";

export class QuadraticModel {

    private _definition: Quadratic;

    constructor(definition: Quadratic) {
        this._definition = $state(definition);
    }

    get definition(): Quadratic {
        return this._definition;
    }

    set definition(value: Quadratic) {
        this._definition = value;
    }

    get form() {
        return this._definition.form;
    }

    get coefficients() {
        return this._definition.coefficients;
    }

    evaluate(x: number): number {
        return evaluateQuadratic(this._definition, x);
    }

    evaluateDerivative(x: number): number {
        return evaluateQuadraticDerivative(this._definition, x);
    }
}