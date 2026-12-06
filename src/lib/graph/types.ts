import type { QuadraticModel } from
        "#lib/math/quadratic/quadraticModel.svelte.ts";

import type { FunctionGeometry } from
        "#lib/viewport/geometry/functionGeometry.svelte.ts";

import type { TangentLineGeometry } from
        "#lib/viewport/geometry/tangentLineGeometry.svelte.ts";

export type QuadraticGraphEntry = {
    readonly model: QuadraticModel;
    readonly geometry: FunctionGeometry;
    tangents: TangentLineGeometry[];
};