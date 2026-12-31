# React Chart Examples: 28 Charts in TypeScript, One File Each

Line, bar, pie, scatter, bubble, contour, polar, Smith, real-time and 3D charts for React. Every chart is one component in one file, so you can copy the one you need into your app.
Drawn by the C++ engine of ProEssentials in WebAssembly, the 3D charts on WebGPU.

**See all 28 charts live now in your browser, with their source code:**
**[Live React chart examples](https://gigasoft.com/react-chart-examples-live-demo/)**. Nothing to install.

![React chart examples: 3D waterfall, contour plot, bar chart, multiple axes, Delaunay surface, bubble, area, 3D bars, time series, line, pie, tooltip, Smith, polar and real-time charts](docs/React-Chart-Examples-Line-Bar-Contour-3D-TypeScript-ProEssentials.jpg)

- [React chart library](https://gigasoft.com/react-chart-library), what the library does and how it compares
- [proessentials-react on npm](https://www.npmjs.com/package/proessentials-react)
- [The same charts in C#](https://gigasoft.com/examples), 116 examples for WPF, WinForms and WinUI
- [JavaScript without React](https://github.com/GigasoftInc/proessentials-js-demo), the example browser with source code beside each chart

---

## Run it

```
git clone https://github.com/GigasoftInc/react-chart-examples-typescript-proessentials.git
cd react-chart-examples-typescript-proessentials
npm install
npm start
```

Then open the address it prints.

---

## The charts

### Basic charts

| chart | file | shows |
| --- | --- | --- |
| [Line chart](https://gigasoft.com/react-chart-examples-live-demo/#line-chart) | [`LineChart.tsx`](src/charts/LineChart.tsx) | Four curves with X and Y values |
| [Area chart](https://gigasoft.com/react-chart-examples-live-demo/#area-chart) | [`AreaChart.tsx`](src/charts/AreaChart.tsx) | Four states over twelve months, with a data table below |
| [Bar chart](https://gigasoft.com/react-chart-examples-live-demo/#bar-chart) | [`BarChart.tsx`](src/charts/BarChart.tsx) | Grouped bars, and two average lines that the chart calculates |
| [Stacked bar chart](https://gigasoft.com/react-chart-examples-live-demo/#stacked-bar-chart) | [`StackedBarChart.tsx`](src/charts/StackedBarChart.tsx) | The menu of the right mouse button turns it into horizontal bars |
| [Horizontal bar chart](https://gigasoft.com/react-chart-examples-live-demo/#horizontal-bar-chart) | [`HorizontalBarChart.tsx`](src/charts/HorizontalBarChart.tsx) | Stacked from left to right, a click in the table hides a state |
| [Pie chart](https://gigasoft.com/react-chart-examples-live-demo/#pie-chart) | [`PieChart.tsx`](src/charts/PieChart.tsx) | Labels that avoid each other, a double click on a label pulls its slice out |

### Scientific charts

| chart | file | shows |
| --- | --- | --- |
| [Scatter plot](https://gigasoft.com/react-chart-examples-live-demo/#scatter-plot) | [`ScatterPlot.tsx`](src/charts/ScatterPlot.tsx) | Points that you can drag with the mouse |
| [Bubble chart](https://gigasoft.com/react-chart-examples-live-demo/#bubble-chart) | [`BubbleChart.tsx`](src/charts/BubbleChart.tsx) | X, Y and size, a click on the center of a bubble shows its values |
| [Log scale chart](https://gigasoft.com/react-chart-examples-live-demo/#log-scale-chart) | [`LogScaleChart.tsx`](src/charts/LogScaleChart.tsx) | Two logarithmic axes that get finer while you zoom |
| [Polar chart](https://gigasoft.com/react-chart-examples-live-demo/#polar-chart) | [`PolarChart.tsx`](src/charts/PolarChart.tsx) | Angle and distance from the center, as for the pattern of an antenna |
| [Smith chart](https://gigasoft.com/react-chart-examples-live-demo/#smith-chart) | [`SmithChart.tsx`](src/charts/SmithChart.tsx) | The impedance grid of radio engineering, one property of the polar chart |

### Contour plots

| chart | file | shows |
| --- | --- | --- |
| [Contour plot](https://gigasoft.com/react-chart-examples-live-demo/#contour-plot) | [`ContourPlot.tsx`](src/charts/ContourPlot.tsx) | 1000 x 1000 elevations in colors of your own |
| [Delaunay contour](https://gigasoft.com/react-chart-examples-live-demo/#delaunay-contour) | [`DelaunayContour.tsx`](src/charts/DelaunayContour.tsx) | Contours from 70 points at free positions, no grid needed |

### 3D charts

| chart | file | shows |
| --- | --- | --- |
| [3D scatter plot](https://gigasoft.com/react-chart-examples-live-demo/#3d-scatter-plot) | [`ScatterPlot3D.tsx`](src/charts/ScatterPlot3D.tsx) | 5,000 points on three logarithmic axes |
| [3D bar chart](https://gigasoft.com/react-chart-examples-live-demo/#3d-bar-chart) | [`BarChart3D.tsx`](src/charts/BarChart3D.tsx) | 15 x 15 bars with names for rows and columns |
| [3D waterfall plot](https://gigasoft.com/react-chart-examples-live-demo/#3d-waterfall-plot) | [`WaterfallPlot3D.tsx`](src/charts/WaterfallPlot3D.tsx) | 101 curves one behind the other, colored by height |
| [3D Delaunay surface](https://gigasoft.com/react-chart-examples-live-demo/#3d-delaunay-surface) | [`DelaunaySurface3D.tsx`](src/charts/DelaunaySurface3D.tsx) | A surface from 70 points at free positions |

### Time and real time

| chart | file | shows |
| --- | --- | --- |
| [Time series chart](https://gigasoft.com/react-chart-examples-live-demo/#time-series-chart) | [`TimeSeriesChart.tsx`](src/charts/TimeSeriesChart.tsx) | 60,000 points on a date axis that skips the nights |
| [Real-time chart](https://gigasoft.com/react-chart-examples-live-demo/#real-time-chart) | [`LiveChart.tsx`](src/charts/LiveChart.tsx) | 400,000 new points for each picture |
| [Circular buffer](https://gigasoft.com/react-chart-examples-live-demo/#real-time-circular-buffer) | [`CircularBufferChart.tsx`](src/charts/CircularBufferChart.tsx) | 8 million points, new ones take the place of the oldest |

### Mouse and touch

| chart | file | shows |
| --- | --- | --- |
| [Zoom and pan](https://gigasoft.com/react-chart-examples-live-demo/#zoom-pan-chart) | [`ZoomPanChart.tsx`](src/charts/ZoomPanChart.tsx) | Mouse wheel zoom in 100,000 points, with a small overview |
| [Tooltip](https://gigasoft.com/react-chart-examples-live-demo/#chart-tooltip) | [`TooltipChart.tsx`](src/charts/TooltipChart.tsx) | A tooltip with a text of your own, and a cross that jumps to the nearest point |
| [Mouse events](https://gigasoft.com/react-chart-examples-live-demo/#chart-mouse-events) | [`MouseInteraction.tsx`](src/charts/MouseInteraction.tsx) | Which point, legend entry or month is below the mouse |
| [Drag to measure](https://gigasoft.com/react-chart-examples-live-demo/#chart-drag-measure) | [`DragMeasureChart.tsx`](src/charts/DragMeasureChart.tsx) | A drag draws a rectangle with its width and height |

### Axes and symbols

| chart | file | shows |
| --- | --- | --- |
| [Multiple Y axes](https://gigasoft.com/react-chart-examples-live-demo/#multiple-y-axis-chart) | [`MultipleYAxisChart.tsx`](src/charts/MultipleYAxisChart.tsx) | Four Y axes over the same plot, each with its own scale and color |
| [Multi axis layouts](https://gigasoft.com/react-chart-examples-live-demo/#multi-axis-layouts) | [`MultiAxisLayouts.tsx`](src/charts/MultiAxisLayouts.tsx) | The same four signals in four layouts, switched by React state |
| [Custom axis labels](https://gigasoft.com/react-chart-examples-live-demo/#custom-axis-labels) | [`CustomAxisLabels.tsx`](src/charts/CustomAxisLabels.tsx) | Words at fixed values, and a function that writes each number |
| [Bitmaps as symbols](https://gigasoft.com/react-chart-examples-live-demo/#bitmap-symbols) | [`BitmapSymbols.tsx`](src/charts/BitmapSymbols.tsx) | Your own pictures as points, painted in the color of the group |

---

## Use one of them in your app

```
npm install proessentials-react
npx proessentials-react init
```

The second command copies the chart engine into `public/proessentials`, so your own server delivers it. Then copy a file, for example `src/charts/BarChart.tsx`, and use it:

```tsx
import { BarChart } from './BarChart';

export function Page() {
  return <BarChart />;
}
```

In Next.js the file begins with the line `'use client'`. Three charts read a data file, copy it from `public/data` too: `ContourPlot`, `BarChart3D` and `WaterfallPlot3D`.
`BitmapSymbols` needs the pictures in `public/symbols`.

---

## Your own data

The examples make their numbers with `Math.random()`. In your app they come as props. Put them into `deps`, and the chart draws again when they change:

```tsx
import { Pesgo, type PesgoChart } from 'proessentials-react';

interface Point { x: number; y: number }

export function MyPoints({ points }: { points: Point[] }) {
  return (
    <Pesgo
      style={{ height: 520 }}
      deps={[points]}
      onInit={(Pesgo1, E) => {
        Pesgo1.PePlot.Method = E.SGraphPlottingMethod.Point;
        Pesgo1.PeString.MainTitle = 'My points';
        Pesgo1.PeString.SubTitle = '';
        Pesgo1.PeData.NullDataValueX = -9999999;
        Pesgo1.PeData.NullDataValue = -9999999;
        show(Pesgo1, points);
      }}
      onUpdate={Pesgo1 => show(Pesgo1, points)}
    />
  );
}

function show(Pesgo1: PesgoChart, points: Point[]) {
  Pesgo1.PeData.Subsets = 1;
  Pesgo1.PeData.Points = points.length;
  points.forEach(({ x, y }, p) => {
    Pesgo1.PeData.X[0][p] = x;
    Pesgo1.PeData.Y[0][p] = y;
  });
  Pesgo1.PeFunction.ReinitializeResetImage();
}
```

- **A value of 0 counts as missing** until `NullDataValue` has another number. The two lines above do that.
- **`Subsets` and `Points` come before the values**, and `ReinitializeResetImage()` comes last. It is the one call that draws.
- **Set `BitmapGradientMode` before `QuickStyle`**, the style reads it.
- For large data use typed arrays and `CopyFrom`, as in `TimeSeriesChart.tsx` and `ContourPlot.tsx`.

---

## One component for each kind of chart

| component | charts |
| --- | --- |
| `Pego` | Categories or dates on the X axis: bar, area, time series |
| `Pesgo` | X and Y values: line, scatter, bubble, contour, real time |
| `Pepso` | Polar and Smith charts |
| `Pepco` | Pie charts |
| `Pe3do` | 3D |

The properties have the names of the .NET controls, and every one is typed: `Pesgo1.PeGrid.Configure.XAxisScaleControl = E.ScaleControl.Log`. The right mouse button opens a menu with styles, export and more.

---

## Browsers

React 18 or 19, also with Strict Mode and Next.js. The 3D charts and the Delaunay contour need WebGPU, the other 23 draw without it. The page has to come over https or from localhost.

---

## More React projects

- [React high performance chart](https://github.com/GigasoftInc/react-fastest-high-performance-chart-webgpu-proessentials), 100 million points, all new in every frame
- [React 3D surface chart](https://github.com/GigasoftInc/react-3d-surface-chart-webgpu-proessentials), 1.8 million points on WebGPU, or your own picture
- [React 3D animation of DNA repair](https://github.com/GigasoftInc/react-3d-animation-molecular-modeling-visualization-dna-repair-proessentials), a molecular model with four enzymes at work
- [React real-time 3D surface](https://github.com/GigasoftInc/react-realtime-3d-surface-spectrogram-webgpu-proessentials), a ripple tank and a 3D spectrogram, all points new in every picture
- [React real-time heatmap](https://github.com/GigasoftInc/react-realtime-heatmap-spectrogram-proessentials), live audio spectrogram with microphone
- [React candlestick chart with trading signals](https://github.com/GigasoftInc/react-candlestick-chart-trading-signals-proessentials), Bollinger Bands, RSI, stochastic, popup and cursor
- [React CT and MRI viewer](https://github.com/GigasoftInc/react-ct-mri-dicom-nifti-viewer-proessentials), opens DICOM and NIfTI, with 3D, slices, profile and histogram
- [React LiDAR viewer](https://github.com/GigasoftInc/react-lidar-point-cloud-viewer-las-laz-proessentials), opens LAS and LAZ, with map and cross section
- [React 3D weather radar](https://github.com/GigasoftInc/react-nexrad-3d-weather-radar-viewer-proessentials), live NEXRAD scans, storms in 3D
- [Four linked React charts](https://github.com/GigasoftInc/proessentials-js-react-charts), a 3D surface, a heatmap, a line and a candlestick chart that share React state

---

## License

ProEssentials is a commercial product, free for commercial use under USD 250,000 annual revenue. See [PEJS-LICENSE.md](PEJS-LICENSE.md) and
[gigasoft.com/license](https://gigasoft.com/license). The React component `proessentials-react` is MIT licensed.
