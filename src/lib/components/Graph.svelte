<script lang="ts">
    import { Viewport } from "#lib/viewport/viewport.svelte.ts"
    import { Grid } from "#lib/viewport/grid.svelte.ts"
    import { GridGeometry } from "#lib/viewport/geometry/gridGeometry.svelte.ts";
    import { AxesGeometry } from "#lib/viewport/geometry/axesGeometry.svelte.ts";
    import { TangentLineGeometry } from "#lib/viewport/geometry/tangentLineGeometry.svelte.ts";
    import { FunctionGeometry } from "#lib/viewport/geometry/functionGeometry.svelte.ts";
    import { createSvgViewportAction } from "#lib/viewport/controls/viewportControls.ts";

    import type { Vector2, Range } from '#lib/viewport/types.ts';
    import { evaluateQuadratic } from "#lib/math/quadratic/quadratic.ts";
    import type { Quadratic, EvaluateFunction } from "#lib/math/quadratic/quadratic.ts";
    
    import { QuadraticModel } from "#lib/math/quadratic/quadraticModel.svelte.ts";
    
    import QuadraticEditor from "#lib/components/QuadraticEditor.svelte";

    //import { evaluateQuadraticDerivative } from "#lib/math/quadratic/differentiation.ts";
    //import { pointAlongLine } from "#lib/viewport/geometry/lineGeometry.svelte.ts"
    //import type { Line2D } from "#lib/viewport/types.ts";

    const viewport = new Viewport({width: 800, height: 800});
    const grid = new Grid({gridSpacing: 1});
    const axes = new AxesGeometry(viewport);
    const gridGeo = new GridGeometry(viewport, grid);
    
    const controls = createSvgViewportAction(viewport, {
        
        onPointerPosition: (position) => {
            pointerCoordinates = position;
        },
        onViewportChange: () => {
            
        }
    })

    let pointerCoordinates: Vector2 = $state({x: 0, y: 0});
    let enableViewportAxis: boolean = $state(false);
    
    //const MAX_SAMPLES = 100000

    //const quadratic: Quadratic = { form: "standard", coefficients: {a: 1, b: -5 , c:6 } };
    //const quadratic: Quadratic = { form: "vertex", coefficients: { a: 2, h: 3, k:-5 } };
    //const quadratic: Quadratic = { form: "factored", coefficients: {a: 1, r1:3, r2:2 } };

    const step: number = 0.1;
    
    const quadratic = new QuadraticModel({
        form: "vertex",
        coefficients: {
            a: 2,
            h: 3,
            k: -5
        }
    });

    const tangentGeo = new TangentLineGeometry(
        viewport,
        quadratic,
        3
    );
    
    const quadraticGeo = new FunctionGeometry(
        viewport,
        (x) => quadratic.evaluate(x),
        step
    );

    // const pathString = $derived(
    //     createPath(
    //         (x) => quadratic.evaluate(x),
    //         viewport.xRange,
    //         h
    //     )
    // );
    //
    //
    // function createPath(
    //     evaluator: EvaluateFunction,
    //     r: Range,
    //     h: number
    // ): string
    // {
    //     if(h <= 0 || !Number.isFinite(h))
    //         return "";
    //     if(!Number.isFinite(r.min) ||
    //         !Number.isFinite(r.max) ||
    //         r.min >= r.max) {
    //         return "";
    //     }
    //     const maxIndex = Math.floor((r.max - r.min) / h);
    //     const sampleCount = maxIndex + 1;
    //     if (!Number.isFinite(sampleCount) || sampleCount > MAX_SAMPLES)
    //         return "";
    //     let d = "";
    //     for (let n = 0; n <= maxIndex; n++)
    //     {
    //         const x = r.min + (n * h)
    //         const y = quadratic.evaluate(x);
    //         const t = viewport.worldToViewport({x, y});
    //         d += `${n === 0 ? "M" : " L"} ${t.x} ${t.y}`
    //     }
    //     return d
    // }
    
</script>

<div class="graph-layout">
    <div class="graph-container">
        <div>
            x: {pointerCoordinates.x.toFixed(3)}
            y: {pointerCoordinates.y.toFixed(3)}
        </div>
        <svg
                role = "img"
                aria-label="Interactive graph viewport"
                width={viewport.width}
                height={viewport.height}
                viewBox={`0 0 ${viewport.width} ${viewport.height}`}
                use:controls
        >
            
    
            {#if enableViewportAxis}
            <!-- Draw viewport x axis -->
            <line
                    x1="0"
                    y1={viewport.center.y}
                    x2={viewport.width}
                    y2={viewport.center.y}
                    stroke="blue"
                    stroke-width="2"
                    stroke-dasharray="5,5"
            />
            <!-- Draw viewport y axis -->
            <line
                    x1={viewport.center.x}
                    y1="0"
                    x2={viewport.center.x}
                    y2={viewport.height}
                    stroke="yellow"
                    stroke-width="2"
                    stroke-dasharray="5,5"
            />
            {/if}
            
            <!-- Draw Grid -->
            {#each gridGeo.xGridLines as line}
                <line
                        x1={line.start.x}
                        y1={line.start.y}
                        x2={line.end.x}
                        y2={line.end.y}
                        stroke="lightgrey"/>
            {/each}
    
            {#each gridGeo.yGridLines as line}
                <line
                        x1={line.start.x}
                        y1={line.start.y}
                        x2={line.end.x}
                        y2={line.end.y}
                        stroke="lightgrey"/>
            {/each}
            
            <!-- Draw graph x axis -->
            <line x1="0" y1={viewport.visibleOrigin.y} x2={viewport.width} y2={viewport.visibleOrigin.y} stroke="black" />
            {#each axes.xAxisMarkings as marking}
                <line
                        x1={marking.start.x}
                        y1={marking.start.y}
                        x2={marking.end.x}
                        y2={marking.end.y}
                        stroke="black"
                />
            {/each}
    
            <!-- Draw graph y axis -->
            <line x1={viewport.visibleOrigin.x} y1="0" x2={viewport.visibleOrigin.x} y2={viewport.height} stroke="black" />
            {#each axes.yAxisMarkings as marking}
                <line
                        x1={marking.start.x}
                        y1={marking.start.y}
                        x2={marking.end.x}
                        y2={marking.end.y}
                        stroke="black"
                />
            {/each}
            <path
                    d={quadraticGeo.path}
                    stroke="orange"
                    stroke-width="2"
                    fill="none"
            />
            <line
                    x1={tangentGeo.line.start.x}
                    y1={tangentGeo.line.start.y}
                    x2={tangentGeo.line.end.x}
                    y2={tangentGeo.line.end.y}
                    stroke="blue"
                    stroke-width="1"
            />
            
        </svg>
    </div>
    <QuadraticEditor
            {quadratic}
            tangent={tangentGeo}
    />
</div>


<style>
    .graph-layout {
        display: flex;
        flex-direction: row;
        align-items: flex-start;
        gap: 16px;
    }

    .graph-container {
        flex-shrink: 0;
    }

    .controls-container {
        width: 320px;
        flex-shrink: 0;
    }
    
    svg {
        background-color: white;
        border: 1px solid black;
        margin: 5px;
        touch-action: none;
    }
</style>