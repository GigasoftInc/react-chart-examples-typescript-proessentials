import { PERGB, Pesgo } from 'proessentials-react';

const GROUPS = [
  { name: 'Horsepower', color: PERGB(255, 213, 0, 69) },
  { name: 'Torque', color: PERGB(255, 63, 200, 0) },
];
const POINTS = 500;

export function LogScaleChart() {
  return (
    <Pesgo
      style={{ height: 520 }}
      onInit={(Pesgo1, E) => {
        Pesgo1.PeData.Subsets = GROUPS.length;
        Pesgo1.PeData.Points = POINTS;
        GROUPS.forEach((group, s) => {
          for (let p = 0; p < POINTS; p++) {
            Pesgo1.PeData.X[s][p] = (p + 1) * 1700;
            Pesgo1.PeData.Y[s][p] = (p + 1) * (100 + Math.random() * 850 * (s + 1));
          }
          Pesgo1.PeString.SubsetLabels[s] = group.name;
          Pesgo1.PeColor.SubsetColors[s] = group.color;
          Pesgo1.PeLegend.SubsetPointTypes[s] = E.PointType.DotSolid;
        });

        // Both axes are logarithmic. With one of the two lines it is a semi-log chart.
        Pesgo1.PeGrid.Configure.XAxisScaleControl = E.ScaleControl.Log;
        Pesgo1.PeGrid.Configure.YAxisScaleControl = E.ScaleControl.Log;

        Pesgo1.PePlot.Method = E.SGraphPlottingMethod.Point;
        Pesgo1.PePlot.Option.LineShadows = true;
        Pesgo1.PeColor.PointBorderColor = PERGB(100, 0, 0, 0);

        Pesgo1.PeString.MainTitle = 'Zoom with the mouse wheel';
        Pesgo1.PeString.SubTitle = '';
        Pesgo1.PeString.XAxisLabel = 'Log X';
        Pesgo1.PeString.YAxisLabel = 'Performance';

        Pesgo1.PeColor.BitmapGradientMode = true;
        Pesgo1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
        Pesgo1.PeGrid.Style = E.GridStyle.Dot;
        Pesgo1.PeGrid.Configure.AutoMinMaxPadding = 1;
        Pesgo1.PeLegend.Style = E.LegendStyle.OneLine;
        Pesgo1.PeLegend.SimplePoint = true;
        Pesgo1.PeFont.Fixed = true;
        Pesgo1.PeFont.FontSize = E.FontSize.Large;
        Pesgo1.PeFont.MainTitle.Bold = true;
        Pesgo1.PeFont.Label.Bold = true;
        Pesgo1.PeConfigure.TextShadows = E.TextShadows.BoldText;
        Pesgo1.PeConfigure.ImageAdjustLeft = 20;
        Pesgo1.PeConfigure.ImageAdjustRight = 20;
        Pesgo1.PeConfigure.PrepareImages = true;

        // The tooltip shows X and Y, the mouse wheel and a drag zoom. The middle mouse button moves the zoomed chart.
        Pesgo1.PeData.Precision = E.DataPrecision.OneDecimal;
        Pesgo1.PeUserInterface.Cursor.PromptTracking = true;
        Pesgo1.PeUserInterface.Cursor.PromptStyle = E.CursorPromptStyle.XYValues;
        Pesgo1.PeUserInterface.Cursor.PromptLocation = E.CursorPromptLocation.ToolTip;
        Pesgo1.PeUserInterface.Allow.Zooming = E.AllowZooming.HorzAndVert;
        Pesgo1.PeUserInterface.Allow.ZoomStyle = E.ZoomStyle.Ro2Not;
        Pesgo1.PeUserInterface.Scrollbar.MouseDraggingX = true;
        Pesgo1.PeUserInterface.Scrollbar.MouseDraggingY = true;
        Pesgo1.PeUserInterface.Allow.FocalRect = false;
        Pesgo1.PeUserInterface.Allow.Customization = false;
        Pesgo1.PeUserInterface.Scrollbar.MouseWheelFunction = E.MouseWheelFunction.HorizontalVerticalZoom;
        Pesgo1.PeUserInterface.Scrollbar.MouseWheelZoomSmoothness = 8;
        Pesgo1.PeUserInterface.Scrollbar.ScrollingHorzZoom = true;
        Pesgo1.PeUserInterface.Scrollbar.ScrollingVertZoom = true;

        Pesgo1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
