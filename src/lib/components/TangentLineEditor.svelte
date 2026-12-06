<script lang="ts">
    import type { TangentLineGeometry } from
            "#lib/viewport/geometry/tangentLineGeometry.svelte.ts";

    let { tangent }: {
        tangent: TangentLineGeometry;
    } = $props();

    function updateX(input: HTMLInputElement): void {
        const value = input.valueAsNumber;

        if (!Number.isFinite(value)) {
            input.value = String(tangent.x);
            return;
        }

        tangent.x = value;
    }
</script>

<div class="tangent-editor">
    <h4>Tangent line</h4>

    <label>
        Evaluation position (x)

        <input
                type="number"
                step={0.1}
                value={tangent.x}
                onchange={(event) =>
                updateX(event.currentTarget)}
        />
    </label>

    <div>
        Point: ({tangent.point.x.toFixed(3)},
        {tangent.point.y.toFixed(3)})
    </div>

    <div>
        Slope: {tangent.slope.toFixed(3)}
    </div>
</div>

<style>
    .tangent-editor {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 12px;
        border: 1px solid #ccc;
        border-radius: 4px;
    }

    h4 {
        margin: 0;
    }

    label {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }
</style>