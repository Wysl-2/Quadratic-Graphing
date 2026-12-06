<script lang="ts">
    import type { QuadraticModel } from
            "#lib/math/quadratic/quadraticModel.svelte.ts";

    import type { TangentLineGeometry } from
            "#lib/viewport/geometry/tangentLineGeometry.svelte.ts";

    import TangentLineEditor from
            "#lib/components/TangentLineEditor.svelte";

    let { quadratic, tangents }: {
        quadratic: QuadraticModel;
        tangents: TangentLineGeometry[];
    } = $props();

    const equations = {
        standard: "f(x) = ax² + bx + c",
        vertex: "f(x) = a(x − h)² + k",
        factored: "f(x) = a(x − r₁)(x − r₂)"
    };

    const coefficients = $derived(
        Object.entries(quadratic.coefficients)
    );

    function changeForm(form: string): void {

        if (form === quadratic.form)
            return;

        switch (form) {
            case "standard":
                quadratic.definition = {
                    form: "standard",
                    coefficients: {
                        a: 1,
                        b: 0,
                        c: 0
                    }
                };
                break;

            case "vertex":
                quadratic.definition = {
                    form: "vertex",
                    coefficients: {
                        a: 1,
                        h: 0,
                        k: 0
                    }
                };
                break;

            case "factored":
                quadratic.definition = {
                    form: "factored",
                    coefficients: {
                        a: 1,
                        r1: 0,
                        r2: 0
                    }
                };
                break;
        }
    }

    function updateCoefficient(
        name: string,
        previousValue: number,
        input: HTMLInputElement
    ): void {
        let value = input.valueAsNumber;

        if (!Number.isFinite(value)) {
            input.value = String(previousValue);
            return;
        }

        if (name === "a" && value === 0) {
            value = previousValue > 0 ? -0.1 : 0.1;
        }

        Object.assign(quadratic.coefficients, {
            [name]: value
        });

        input.value = String(value);
    }
</script>

<div class="quadratic-editor">

    <h3>Quadratic</h3>

    <label>
        Form

        <select
                value={quadratic.form}
                onchange={(event) =>
                changeForm(event.currentTarget.value)}
        >
            <option value="standard">Standard</option>
            <option value="vertex">Vertex</option>
            <option value="factored">Factored</option>
        </select>
    </label>

    <div class="equation">
        {equations[quadratic.form]}
    </div>

    <div class="coefficients">
        {#each coefficients as [name, value] (name)}
            <label>
                {name}

                <input
                        type="number"
                        step={0.1}
                        value={value}
                        onchange={(event) =>
                        updateCoefficient(
                            name,
                            value,
                            event.currentTarget
                        )}
                />
            </label>
        {/each}
    </div>

    {#each tangents as tangent (tangent)}
        <TangentLineEditor {tangent} />
    {/each}

</div>

<style>
    .quadratic-editor {
        display: flex;
        flex-direction: column;
        gap: 12px;

        padding: 16px;
        border: 1px solid #ccc;
        border-radius: 4px;
    }

    h3 {
        margin: 0;
    }

    label {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    .coefficients {
        display: flex;
        gap: 8px;
    }

    .coefficients label {
        flex: 1;
        min-width: 0;
    }

    input, select {
        padding: 6px;
        min-width: 0;
    }

    .equation {
        padding: 8px;
        font-family: monospace;
    }
</style>