import { PERGB, Pesgo } from 'proessentials-react';

const SIGNALS = [
  { name: 'Horsepower', color: PERGB(255, 240, 50, 105) },
  { name: 'Torque', color: PERGB(255, 63, 200, 0) },
  { name: 'Temperature', color: PERGB(255, 212, 168, 0) },
  { name: 'Pressure', color: PERGB(255, 215, 80, 200) },
];
const POINTS = 120;

export function MultipleYAxisChart() {
  return (
    <Pesgo
      style={{ height: 520 }}
      onInit={(Pesgo1, E) => {
        Pesgo1.PeData.Subsets = SIGNALS.length;
        Pesgo1.PeData.Points = POINTS;
        SIGNALS.forEach((signal, s) => {
          const shift = Math.floor(Math.random() * 250);
          for (let p = 0; p < POINTS; p++) {
            Pesgo1.PeData.X[s][p] = (p + 1) * 100;
            Pesgo1.PeData.Y[s][p] = p + 1 + Math.random() * 250 + Math.sin((shift + p) * 0.03) * 700 - s * 140;
          }
          Pesgo1.PeString.SubsetLabels[s] = signal.name;
          Pesgo1.PeColor.SubsetColors[s] = signal.color;
          Pesgo1.PeLegend.SubsetLineTypes[s] = E.LineType.MediumSolid;
        });

        // One axis for each signal, all four over the same plot.
        const { Area, Line, PointsPlusLine, Point } = E.SGraphPlottingMethod;
        [Area, Line, PointsPlusLine, Point].forEach((method, axis) => {
          Pesgo1.PeGrid.MultiAxesSubsets[axis] = 1;
          Pesgo1.PeGrid.WorkingAxis = axis;
          Pesgo1.PePlot.Method = method;
          Pesgo1.PeString.YAxisLabel = SIGNALS[axis].name;
          Pesgo1.PeColor.YAxis = SIGNALS[axis].color;
        });
        Pesgo1.PeGrid.WorkingAxis = 0;
        Pesgo1.PeGrid.OverlapMultiAxes[0] = SIGNALS.length;
        Pesgo1.PeGrid.Option.MultiAxisStyle = E.MultiAxisStyle.SeparateAxes;
        Pesgo1.PeGrid.Option.AxisNumberSpacing = 2;
        Pesgo1.PePlot.Option.AreaGradientStyle = E.PlotGradientStyle.VerticalAscentInverse;
        Pesgo1.PePlot.Option.LineShadows = true;
        Pesgo1.PeColor.PointBorderColor = PERGB(100, 0, 0, 0);

        Pesgo1.PeString.MainTitle = 'Zoom and Pan horizontal and vertical';
        Pesgo1.PeString.SubTitle = '';
        Pesgo1.PeString.XAxisLabel = 'Duration';

        Pesgo1.PeColor.BitmapGradientMode = true;
        Pesgo1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
        Pesgo1.PeColor.TickColor = PERGB(0, 1, 0, 0); // the ticks take the color of their axis
        Pesgo1.PeGrid.Style = E.GridStyle.Dot;
        Pesgo1.PeGrid.Configure.AutoMinMaxPadding = 1;
        Pesgo1.PeLegend.Style = E.LegendStyle.OneLine;
        Pesgo1.PeLegend.SimplePoint = true;
        Pesgo1.PeLegend.SimpleLine = true;
        Pesgo1.PeFont.Fixed = true;
        Pesgo1.PeFont.SizeGlobalCntl = 1.3;
        Pesgo1.PeFont.MainTitle.Bold = true;
        Pesgo1.PeFont.Label.Bold = true;
        Pesgo1.PeString.TextShadows = E.TextShadows.NoShadows;
        Pesgo1.PeConfigure.ImageAdjustLeft = 20;
        Pesgo1.PeConfigure.ImageAdjustRight = 20;
        Pesgo1.PeConfigure.PrepareImages = true;

        // The tooltip shows X and Y, a drag with the mouse zooms. The scroll bars and the middle mouse button move the chart.
        Pesgo1.PeData.Precision = E.DataPrecision.OneDecimal;
        Pesgo1.PeUserInterface.Cursor.PromptTracking = true;
        Pesgo1.PeUserInterface.Cursor.PromptStyle = E.CursorPromptStyle.XYValues;
        Pesgo1.PeUserInterface.Cursor.PromptLocation = E.CursorPromptLocation.ToolTip;
        Pesgo1.PeUserInterface.Allow.Zooming = E.AllowZooming.HorzAndVert;
        Pesgo1.PeUserInterface.Allow.ZoomStyle = E.ZoomStyle.Ro2Not;
        Pesgo1.PeUserInterface.Allow.FocalRect = false;
        Pesgo1.PeUserInterface.Allow.Customization = false;
        Pesgo1.PeUserInterface.Scrollbar.ScrollingHorzZoom = true;
        Pesgo1.PeUserInterface.Scrollbar.ScrollingVertZoom = true;
        Pesgo1.PeUserInterface.Scrollbar.MouseDraggingX = true;
        Pesgo1.PeUserInterface.Scrollbar.MouseDraggingY = true;

        Pesgo1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
