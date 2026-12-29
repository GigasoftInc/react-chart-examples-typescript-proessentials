import { PERGB, Pesgo } from 'proessentials-react';

const SIGNALS = [
  { name: 'Horsepower', color: PERGB(255, 213, 0, 69) },
  { name: 'Torque', color: PERGB(255, 63, 200, 0) },
  { name: 'Temperature', color: PERGB(255, 212, 168, 0) },
  { name: 'Pressure', color: PERGB(255, 169, 0, 153) },
];
const POINTS = 120;

export function LineChart() {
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

        Pesgo1.PePlot.Method = E.SGraphPlottingMethod.PointsPlusSpline;
        Pesgo1.PePlot.Option.LineShadows = true;
        Pesgo1.PeColor.PointBorderColor = PERGB(100, 0, 0, 0);

        Pesgo1.PeString.MainTitle = 'Test Results';
        Pesgo1.PeString.SubTitle = '';
        Pesgo1.PeString.XAxisLabel = 'Duration';
        Pesgo1.PeString.YAxisLabel = 'Performance';

        Pesgo1.PeColor.BitmapGradientMode = false;
        Pesgo1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
        Pesgo1.PeGrid.Style = E.GridStyle.Dot;
        Pesgo1.PeGrid.Configure.AutoMinMaxPadding = 1;
        Pesgo1.PeLegend.Style = E.LegendStyle.OneLine;
        Pesgo1.PeLegend.SimplePoint = true;
        Pesgo1.PeFont.Fixed = true;
        Pesgo1.PeFont.FontSize = E.FontSize.Large;
        Pesgo1.PeFont.MainTitle.Bold = true;
        Pesgo1.PeFont.Label.Bold = true;
        Pesgo1.PeConfigure.ImageAdjustLeft = 20;
        Pesgo1.PeConfigure.ImageAdjustRight = 20;
        Pesgo1.PeConfigure.PrepareImages = true;

        // The tooltip shows X and Y, a drag with the mouse zooms. The middle mouse button moves the zoomed chart.
        Pesgo1.PeData.Precision = E.DataPrecision.OneDecimal;
        Pesgo1.PeUserInterface.Cursor.PromptTracking = true;
        Pesgo1.PeUserInterface.Cursor.PromptStyle = E.CursorPromptStyle.XYValues;
        Pesgo1.PeUserInterface.Cursor.PromptLocation = E.CursorPromptLocation.ToolTip;
        Pesgo1.PeUserInterface.Allow.Zooming = E.AllowZooming.HorzAndVert;
        Pesgo1.PeUserInterface.Allow.ZoomStyle = E.ZoomStyle.Ro2Not;
        Pesgo1.PeUserInterface.Scrollbar.ScrollingHorzZoom = true;
        Pesgo1.PeUserInterface.Scrollbar.MouseDraggingX = true;
        Pesgo1.PeUserInterface.Scrollbar.MouseDraggingY = true;
        Pesgo1.PeUserInterface.Allow.FocalRect = false;
        Pesgo1.PeUserInterface.Allow.Customization = false;

        Pesgo1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
