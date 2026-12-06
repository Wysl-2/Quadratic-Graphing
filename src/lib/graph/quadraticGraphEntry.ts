import type { QuadraticGraphEntry } from
        "#lib/graph/types.ts";

import type { Viewport } from
        "#lib/viewport/viewport.svelte.ts";

import type { Quadratic } from
        "#lib/math/quadratic/quadratic.ts";

import { QuadraticModel } from
        "#lib/math/quadratic/quadraticModel.svelte.ts";

import { FunctionGeometry } from
        "#lib/viewport/geometry/functionGeometry.svelte.ts";

import { TangentLineGeometry } from
        "#lib/viewport/geometry/tangentLineGeometry.svelte.ts";

export function createQuadraticGraphEntry(
    viewport: Viewport,
    definition: Quadratic,
    tangentPositions: number[] = [],
    step: number = 0.1
): QuadraticGraphEntry {

    const model = new QuadraticModel(definition);

    const geometry = new FunctionGeometry(
        viewport,
        (x) => model.evaluate(x),
        step
    );

    const tangents = tangentPositions.map(
        (x) => new TangentLineGeometry(
            viewport,
            model,
            x
        )
    );

    return {
        model,
        geometry,
        tangents
    };
}