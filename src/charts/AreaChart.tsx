import { PERGB, Pego } from 'proessentials-react';

const STATES = [
  { name: 'Texas', color: PERGB(255, 213, 0, 69) },
  { name: 'Florida', color: PERGB(255, 63, 200, 0) },
  { name: 'Washington', color: PERGB(255, 212, 168, 0) },
  { name: 'California', color: PERGB(255, 169, 0, 153) },
];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function AreaChart() {
  return (
    <Pego
      style={{ height: 520 }}
      onInit={(Pego1, E) => {
        Pego1.PeData.Subsets = STATES.length;
        Pego1.PeData.Points = MONTHS.length;
        STATES.forEach((state, s) => {
          for (let p = 0; p < MONTHS.length; p++) {
            Pego1.PeData.Y[s][p] = 702 + (p + 1) * 50 - s * 140 + Math.random() * 250;
          }
          Pego1.PeString.SubsetLabels[s] = state.name;
          Pego1.PeColor.SubsetColors[s] = state.color;
        });
        MONTHS.forEach((month, p) => { Pego1.PeString.PointLabels[p] = month; });

        Pego1.PePlot.Method = E.GraphPlottingMethod.Area;
        Pego1.PePlot.Option.AreaGradientStyle = E.PlotGradientStyle.RadialBottomRight;
        Pego1.PePlot.Option.AreaBevelStyle = E.BevelStyle.MediumSmooth;
        Pego1.PeTable.Show = E.GraphPlusTable.Both;
        Pego1.PeData.Precision = E.DataPrecision.OneDecimal;

        Pego1.PeString.MainTitle = 'Units Sold per Month';
        Pego1.PeString.SubTitle = '';
        Pego1.PeString.XAxisLabel = 'Month';
        Pego1.PeString.YAxisLabel = 'Units Sold';

        Pego1.PeColor.BitmapGradientMode = true;
        Pego1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
        Pego1.PeGrid.Style = E.GridStyle.Dot;
        Pego1.PeLegend.Style = E.LegendStyle.OneLine;
        Pego1.PeFont.Fixed = true;
        Pego1.PeFont.FontSize = E.FontSize.Large;
        Pego1.PeFont.MainTitle.Bold = true;
        Pego1.PeFont.Label.Bold = true;
        Pego1.PeConfigure.TextShadows = E.TextShadows.BoldText;
        Pego1.PeConfigure.ImageAdjustLeft = 20;
        Pego1.PeConfigure.ImageAdjustRight = 20;
        Pego1.PeConfigure.PrepareImages = true;

        // More chart types for the menu of the right mouse button.
        Pego1.PePlot.Allow.StackedData = true;
        Pego1.PePlot.Allow.Ribbon = true;

        // The tooltip shows the value, a drag with the mouse zooms. The middle mouse button moves the zoomed chart.
        Pego1.PeUserInterface.Cursor.PromptTracking = true;
        Pego1.PeUserInterface.Allow.Zooming = E.AllowZooming.HorzAndVert;
        Pego1.PeUserInterface.Allow.ZoomStyle = E.ZoomStyle.Ro2Not;
        Pego1.PeUserInterface.Scrollbar.MouseDraggingX = true;
        Pego1.PeUserInterface.Scrollbar.MouseDraggingY = true;
        Pego1.PeUserInterface.Allow.FocalRect = false;
        Pego1.PeUserInterface.Allow.Customization = false;

        Pego1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
