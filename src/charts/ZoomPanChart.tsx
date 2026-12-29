import { PERGB, Pego } from 'proessentials-react';

const POINTS = 100_000;

export function ZoomPanChart() {
  return (
    <Pego
      style={{ height: 520 }}
      onInit={(Pego1, E) => {
        // A slow wave, every second part of it with noise.
        const values = new Float32Array(POINTS);
        for (let p = 0; p < POINTS; p++) values[p] = Math.sin(0.0003 * p) * 500;
        for (let start = 0; start < POINTS; start += 10_000) {
          for (let p = start; p <= start + 5000; p++) values[p] += Math.random() * 100 - 50;
        }
        Pego1.PeData.Subsets = 1;
        Pego1.PeData.Points = POINTS;
        Pego1.PeData.Y.CopyFrom(values, 1, POINTS);
        Pego1.PeData.NullDataValue = -99999;
        Pego1.PeString.SubsetLabels[0] = 'Signal';
        Pego1.PeString.PointLabels[-1] = '0'; // the axis counts the points

        Pego1.PePlot.Method = E.GraphPlottingMethod.Line;
        Pego1.PePlot.DataShadows = E.DataShadows.None;
        Pego1.PeLegend.SubsetLineTypes[0] = E.LineType.ThinSolid;
        Pego1.PeColor.SubsetColors[0] = PERGB(255, 240, 50, 105);
        Pego1.PeTable.Show = E.GraphPlusTable.Both;
        Pego1.PeData.Precision = E.DataPrecision.OneDecimal;

        Pego1.PeString.MainTitle = '100,000 Points';
        Pego1.PeString.SubTitle = '';
        Pego1.PeString.XAxisLabel = 'Point';
        Pego1.PeString.YAxisLabel = 'Amplitude';

        Pego1.PeColor.BitmapGradientMode = true;
        Pego1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
        Pego1.PeGrid.Style = E.GridStyle.Dot;
        Pego1.PeFont.Fixed = true;
        Pego1.PeFont.FontSize = E.FontSize.Large;
        Pego1.PeFont.MainTitle.Bold = true;
        Pego1.PeFont.Label.Bold = true;
        Pego1.PeConfigure.ImageAdjustLeft = 20;
        Pego1.PeConfigure.ImageAdjustRight = 20;
        Pego1.PeConfigure.PrepareImages = true;

        // The mouse wheel zooms, a drag selects a part, the middle mouse button moves the chart.
        const { Allow, Cursor, Scrollbar } = Pego1.PeUserInterface;
        Scrollbar.MouseWheelFunction = E.MouseWheelFunction.HorizontalZoom;
        Scrollbar.MouseWheelZoomFactor = 1.2;
        Scrollbar.MouseWheelZoomSmoothness = 5;
        Scrollbar.PinchZoomFactor = 1.1;
        Scrollbar.PinchZoomSmoothness = 2;
        Scrollbar.MouseDraggingX = true;
        Allow.Zooming = E.AllowZooming.Horizontal;
        Allow.ZoomStyle = E.ZoomStyle.Ro2Not;
        Allow.FocalRect = false;
        Allow.Customization = false;
        Cursor.PromptTracking = true;

        // While the chart is zoomed, a small overview below shows which part is visible. It can be dragged.
        Pego1.PePlot.ZoomWindow.Show = true;

        Pego1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
