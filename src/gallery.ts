import type { ComponentType } from 'react';
import { AreaChart } from './charts/AreaChart';
import { BarChart } from './charts/BarChart';
import { BarChart3D } from './charts/BarChart3D';
import { BitmapSymbols } from './charts/BitmapSymbols';
import { BubbleChart } from './charts/BubbleChart';
import { CircularBufferChart } from './charts/CircularBufferChart';
import { ContourPlot } from './charts/ContourPlot';
import { CustomAxisLabels } from './charts/CustomAxisLabels';
import { DelaunayContour } from './charts/DelaunayContour';
import { DelaunaySurface3D } from './charts/DelaunaySurface3D';
import { DragMeasureChart } from './charts/DragMeasureChart';
import { HorizontalBarChart } from './charts/HorizontalBarChart';
import { LineChart } from './charts/LineChart';
import { LiveChart } from './charts/LiveChart';
import { LogScaleChart } from './charts/LogScaleChart';
import { MouseInteraction } from './charts/MouseInteraction';
import { MultiAxisLayouts } from './charts/MultiAxisLayouts';
import { MultipleYAxisChart } from './charts/MultipleYAxisChart';
import { PieChart } from './charts/PieChart';
import { PolarChart } from './charts/PolarChart';
import { ScatterPlot } from './charts/ScatterPlot';
import { ScatterPlot3D } from './charts/ScatterPlot3D';
import { SmithChart } from './charts/SmithChart';
import { StackedBarChart } from './charts/StackedBarChart';
import { TimeSeriesChart } from './charts/TimeSeriesChart';
import { TooltipChart } from './charts/TooltipChart';
import { WaterfallPlot3D } from './charts/WaterfallPlot3D';
import { ZoomPanChart } from './charts/ZoomPanChart';

export interface Example {
  /** The part of the address after #. */
  address: string;
  name: string;
  /** The name of the file in src/charts. */
  file: string;
  Chart: ComponentType;
  text: string;
  /** Draws nothing useful in a browser without WebGPU. */
  webGpu?: boolean;
  /** A finger that moves up or down belongs to the chart and does not scroll the page. */
  drag?: boolean;
}

export const GROUPS: { name: string; examples: Example[] }[] = [
  {
    name: 'Basic charts',
    examples: [
      { address: 'line-chart', name: 'Line chart', file: 'LineChart', Chart: LineChart, text: 'Four curves with X and Y values' },
      { address: 'area-chart', name: 'Area chart', file: 'AreaChart', Chart: AreaChart, text: 'Four states over twelve months, with a data table below' },
      { address: 'bar-chart', name: 'Bar chart', file: 'BarChart', Chart: BarChart, text: 'Grouped bars, and two average lines that the chart calculates' },
      { address: 'stacked-bar-chart', name: 'Stacked bar chart', file: 'StackedBarChart', Chart: StackedBarChart, text: 'The menu of the right mouse button turns it into horizontal bars' },
      { address: 'horizontal-bar-chart', name: 'Horizontal bar chart', file: 'HorizontalBarChart', Chart: HorizontalBarChart, text: 'Stacked from left to right, a click in the table hides a state' },
      { address: 'pie-chart', name: 'Pie chart', file: 'PieChart', Chart: PieChart, text: 'Labels that avoid each other, a double click on a label pulls its slice out' },
    ],
  },
  {
    name: 'Scientific charts',
    examples: [
      { address: 'scatter-plot', name: 'Scatter plot', file: 'ScatterPlot', Chart: ScatterPlot, text: 'Points that you can drag with the mouse', drag: true },
      { address: 'bubble-chart', name: 'Bubble chart', file: 'BubbleChart', Chart: BubbleChart, text: 'X, Y and size, a click on the center of a bubble shows its values' },
      { address: 'log-scale-chart', name: 'Log scale chart', file: 'LogScaleChart', Chart: LogScaleChart, text: 'Two logarithmic axes that get finer while you zoom' },
      { address: 'polar-chart', name: 'Polar chart', file: 'PolarChart', Chart: PolarChart, text: 'Angle and distance from the center, as for the pattern of an antenna' },
      { address: 'smith-chart', name: 'Smith chart', file: 'SmithChart', Chart: SmithChart, text: 'The impedance grid of radio engineering, one property of the polar chart' },
    ],
  },
  {
    name: 'Contour plots',
    examples: [
      { address: 'contour-plot', name: 'Contour plot', file: 'ContourPlot', Chart: ContourPlot, text: '1000 x 1000 elevations in colors of your own' },
      { address: 'delaunay-contour', name: 'Delaunay contour', file: 'DelaunayContour', Chart: DelaunayContour, text: 'Contours from 70 points at free positions, no grid needed', webGpu: true },
    ],
  },
  {
    name: '3D charts',
    examples: [
      { address: '3d-scatter-plot', name: '3D scatter plot', file: 'ScatterPlot3D', Chart: ScatterPlot3D, text: '5,000 points on three logarithmic axes', webGpu: true, drag: true },
      { address: '3d-bar-chart', name: '3D bar chart', file: 'BarChart3D', Chart: BarChart3D, text: '15 x 15 bars with names for rows and columns', webGpu: true, drag: true },
      { address: '3d-waterfall-plot', name: '3D waterfall plot', file: 'WaterfallPlot3D', Chart: WaterfallPlot3D, text: '101 curves one behind the other, colored by height', webGpu: true, drag: true },
      { address: '3d-delaunay-surface', name: '3D Delaunay surface', file: 'DelaunaySurface3D', Chart: DelaunaySurface3D, text: 'A surface from 70 points at free positions', webGpu: true, drag: true },
    ],
  },
  {
    name: 'Time and real time',
    examples: [
      { address: 'time-series-chart', name: 'Time series chart', file: 'TimeSeriesChart', Chart: TimeSeriesChart, text: '60,000 points on a date axis that skips the nights' },
      { address: 'real-time-chart', name: 'Real-time chart', file: 'LiveChart', Chart: LiveChart, text: '400,000 new points for each picture' },
      { address: 'real-time-circular-buffer', name: 'Circular buffer', file: 'CircularBufferChart', Chart: CircularBufferChart, text: '8 million points, new ones take the place of the oldest' },
    ],
  },
  {
    name: 'Mouse and touch',
    examples: [
      { address: 'zoom-pan-chart', name: 'Zoom and pan', file: 'ZoomPanChart', Chart: ZoomPanChart, text: 'Mouse wheel zoom in 100,000 points, with a small overview' },
      { address: 'chart-tooltip', name: 'Tooltip', file: 'TooltipChart', Chart: TooltipChart, text: 'A tooltip with a text of your own, and a cross that jumps to the nearest point' },
      { address: 'chart-mouse-events', name: 'Mouse events', file: 'MouseInteraction', Chart: MouseInteraction, text: 'Which point, legend entry or month is below the mouse' },
      { address: 'chart-drag-measure', name: 'Drag to measure', file: 'DragMeasureChart', Chart: DragMeasureChart, text: 'A drag draws a rectangle with its width and height', drag: true },
    ],
  },
  {
    name: 'Axes and symbols',
    examples: [
      { address: 'multiple-y-axis-chart', name: 'Multiple Y axes', file: 'MultipleYAxisChart', Chart: MultipleYAxisChart, text: 'Four Y axes over the same plot, each with its own scale and color' },
      { address: 'multi-axis-layouts', name: 'Multi axis layouts', file: 'MultiAxisLayouts', Chart: MultiAxisLayouts, text: 'The same four signals in four layouts, switched by React state' },
      { address: 'custom-axis-labels', name: 'Custom axis labels', file: 'CustomAxisLabels', Chart: CustomAxisLabels, text: 'Words at fixed values, and a function that writes each number' },
      { address: 'bitmap-symbols', name: 'Bitmaps as symbols', file: 'BitmapSymbols', Chart: BitmapSymbols, text: 'Your own pictures as points, painted in the color of the group' },
    ],
  },
];

export const EXAMPLES = GROUPS.flatMap(group => group.examples);
