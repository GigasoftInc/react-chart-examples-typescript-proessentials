import { useState } from 'react';
import { PERGB, Pesgo, type PesgoChart, type PesgoEnums } from 'proessentials-react';

const SIGNALS = [
  { name: 'Horsepower (HP)', axis: 'HP', color: PERGB(255, 0, 229, 229), at: (t: number) => 460 * t ** 0.55 + noise(12) },
  { name: 'Torque (lb-ft)', axis: 'Torque (lb-ft)', color: PERGB(160, 0, 255, 0), at: (t: number) => 55 + 340 * Math.exp(-(((t - 0.56) / 0.3) ** 2)) + noise(10) },
  { name: 'Temperature (F)', axis: 'Temp (F)', color: PERGB(255, 255, 48, 48), at: (t: number) => 165 + 110 * t + noise(8) },
  { name: 'Pressure (PSI)', axis: 'Pressure (PSI)', color: PERGB(255, 255, 210, 0), at: (t: number) => 20 + 26 * Math.sin(t * Math.PI) + noise(4) },
];
const POINTS = 50;

/** signals: how many of them each axis gets. overlap: how many axes share one plot. */
const LAYOUTS = [
  { name: 'All separate', signals: [1, 1, 1, 1], overlap: [] },
  { name: 'All overlapped', signals: [1, 1, 1, 1], overlap: [4] },
  { name: '2 + 2', signals: [1, 1, 1, 1], overlap: [2, 2] },
  { name: 'Two per axis', signals: [2, 2], overlap: [] },
];

export function MultiAxisLayouts() {
  const [layout, setLayout] = useState(0);
  const [right, setRight] = useState(false);

  return (
    <>
      <p style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {LAYOUTS.map(({ name }, i) => <button key={name} aria-pressed={i === layout} onClick={() => setLayout(i)}>{name}</button>)}
        <label><input type="checkbox" checked={right} onChange={event => setRight(event.target.checked)} /> Pressure on the right axis</label>
      </p>
      <Pesgo
        style={{ height: 520 }}
        deps={[layout, right]}
        onInit={(Pesgo1, E) => {
          Pesgo1.PeData.Subsets = SIGNALS.length;
          Pesgo1.PeData.Points = POINTS;
          SIGNALS.forEach((signal, s) => {
            for (let p = 0; p < POINTS; p++) {
              Pesgo1.PeData.X[s][p] = 1000 + p * 5000 / (POINTS - 1);
              Pesgo1.PeData.Y[s][p] = signal.at(p / (POINTS - 1));
            }
            Pesgo1.PeString.SubsetLabels[s] = signal.name;
            Pesgo1.PeColor.SubsetColors[s] = signal.color;
            Pesgo1.PeLegend.SubsetLineTypes[s] = E.LineType.MediumSolid;
          });

          Pesgo1.PeString.MainTitle = 'Engine Dyno, Multi-Axis Layout Explorer';
          Pesgo1.PeString.SubTitle = '';
          Pesgo1.PeString.XAxisLabel = 'RPM';
          Pesgo1.PeColor.BitmapGradientMode = true;
          Pesgo1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
          Pesgo1.PeConfigure.BorderTypes = E.TABorder.DropShadow;
          Pesgo1.PePlot.DataShadows = E.DataShadows.Shadows;
          Pesgo1.PePlot.MarkDataPoints = true;
          Pesgo1.PePlot.Option.SolidLineOverArea = 1;
          Pesgo1.PeGrid.Style = E.GridStyle.Dot;
          Pesgo1.PeGrid.InFront = true;
          Pesgo1.PeGrid.GridBands = false;
          Pesgo1.PeColor.GridBold = true;
          Pesgo1.PeLegend.Style = E.LegendStyle.OneLineTopOfAxis;
          Pesgo1.PeFont.Fixed = true;
          Pesgo1.PeFont.FontSize = E.FontSize.Large;
          Pesgo1.PeFont.MainTitle.Bold = true;
          Pesgo1.PeConfigure.ImageAdjustLeft = 25;
          Pesgo1.PeConfigure.ImageAdjustRight = 25;
          Pesgo1.PeConfigure.PrepareImages = true;

          // The tooltip shows X and Y, a drag with the mouse zooms. The middle mouse button moves the zoomed chart.
          const { Allow, Cursor, Scrollbar } = Pesgo1.PeUserInterface;
          Cursor.PromptTracking = true;
          Cursor.PromptStyle = E.CursorPromptStyle.XYValues;
          Cursor.PromptLocation = E.CursorPromptLocation.ToolTip;
          Allow.Zooming = E.AllowZooming.HorzAndVert;
          Allow.ZoomStyle = E.ZoomStyle.Ro2Not;
          Allow.ZoomLimits = E.ZoomLimits.AxisHorizontal;
          Allow.FocalRect = false;
          Allow.Customization = false;
          Scrollbar.ScrollingHorzZoom = true;
          Scrollbar.ScrollingVertZoom = true;
          Scrollbar.MouseDraggingX = true;
          Scrollbar.MouseDraggingY = true;

          show(Pesgo1, E, layout, right);
        }}
        onUpdate={(Pesgo1, E) => show(Pesgo1, E, layout, right)}
      />
    </>
  );
}

function show(Pesgo1: PesgoChart, E: PesgoEnums, layout: number, right: boolean) {
  const { PeColor, PeGrid, PePlot, PeString } = Pesgo1;
  const { signals, overlap } = LAYOUTS[layout];
  const plots = overlap.length || signals.length;

  PeGrid.MultiAxesSubsets.clear();
  PeGrid.OverlapMultiAxes.clear();
  PeGrid.MultiAxesProportions.clear();
  signals.forEach((count, axis) => { PeGrid.MultiAxesSubsets[axis] = count; });
  overlap.forEach((axes, plot) => { PeGrid.OverlapMultiAxes[plot] = axes; });
  for (let plot = 0; plot < plots; plot++) PeGrid.MultiAxesProportions[plot] = 1 / plots;
  PeGrid.Option.MultiAxisStyle = overlap.length ? E.MultiAxisStyle.GroupAllAxes : E.MultiAxisStyle.SeparateAxes;
  PeGrid.Option.AxisNumberSpacing = 2;
  // The user can move the line between two plots.
  PeGrid.Option.MultiAxesSeparators = E.MultiAxesSeparators.Medium;
  Pesgo1.PeUserInterface.Allow.MultiAxesSizing = plots > 1;

  let first = 0;
  signals.forEach((count, axis) => {
    PeGrid.WorkingAxis = axis;
    PeString.YAxisLabel = SIGNALS.slice(first, first + count).map(signal => signal.axis).join(' / ');
    PeColor.YAxis = SIGNALS[first].color;
    PeString.RYAxisLabel = right && axis === signals.length - 1 ? 'Pressure (PSI)' : '';
    PeColor.RYAxis = SIGNALS[3].color;
    first += count;
  });
  PeGrid.WorkingAxis = 0;

  const { Bar, SplineArea, PointsPlusLine, Spline, OnRightAxis } = E.SGraphPlottingMethods;
  [Bar, SplineArea, PointsPlusLine, right ? Spline + OnRightAxis : Spline].forEach((method, s) => { PePlot.Methods[s] = method; });
  Pesgo1.PeFunction.ReinitializeResetImage();
}

function noise(range: number) {
  return (Math.random() - 0.5) * range;
}
