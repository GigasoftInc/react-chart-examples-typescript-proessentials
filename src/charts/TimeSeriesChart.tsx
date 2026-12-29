import { PERGB, Pego } from 'proessentials-react';

const DAYS = 625;
const VALUES_PER_DAY = 96; // every 5 minutes from 8 am to 4 pm
const POINTS = DAYS * VALUES_PER_DAY;
/** Days since December 30, 1899, the date numbers of the chart. */
const START = Date.UTC(2024, 8, 9) / 86_400_000 + 25_569;

export function TimeSeriesChart() {
  return (
    <Pego
      style={{ height: 520 }}
      onInit={(Pego1, E) => {
        const slow = new Float32Array(POINTS);
        const fast = new Float32Array(POINTS);
        const time = new Float64Array(POINTS);
        for (let p = 0; p < POINTS; p++) {
          slow[p] = 55 + Math.random() * 55 + Math.sin(p * 0.0003) * 500;
          fast[p] = 5 + Math.random() * 55 + Math.sin(p * 0.003) * 400;
          time[p] = START + Math.floor(p / VALUES_PER_DAY) + 8 / 24 + (p % VALUES_PER_DAY) * 5 / 1440;
        }
        Pego1.PeData.Subsets = 2;
        Pego1.PeData.Points = POINTS;
        Pego1.PeData.Y.fastCopyFrom(slow, 0);
        Pego1.PeData.Y.fastCopyFrom(fast, 1);

        // The date axis: the nights without values take no room.
        Pego1.PeData.UsingXDataii = true;
        Pego1.PeData.Xii.CopyFrom(time, 1, POINTS);
        Pego1.PeData.DateTimeMode = true;
        Pego1.PeData.DeltaX = 5;
        Pego1.PeData.DeltasPerDay = VALUES_PER_DAY;
        Pego1.PeData.StartTime = 8 / 24;
        Pego1.PeGrid.Option.YearMonthDayPrompt = E.YearMonthDayPrompt.InsideTop;

        Pego1.PePlot.Method = E.GraphPlottingMethod.Area;
        Pego1.PePlot.DataShadows = E.DataShadows.None;
        Pego1.PeData.Filter2D = E.Filter2D.Fastest;
        Pego1.PeColor.SubsetColors[0] = PERGB(175, 220, 30, 30);
        Pego1.PeColor.SubsetColors[1] = PERGB(125, 70, 130, 255);
        Pego1.PePlot.Option.SubsetGradientStyle[0] = E.PlotGradientStyle.RadialTopLeft;
        Pego1.PePlot.Option.SubsetGradientStyle[1] = E.PlotGradientStyle.RadialBottomRight;

        Pego1.PeString.MainTitle = 'Zoom gradually inward and study the x axis';
        Pego1.PeString.SubTitle = '';
        Pego1.PeString.XAxisLabel = '';
        Pego1.PeLegend.Show = false;

        Pego1.PeColor.BitmapGradientMode = true;
        Pego1.PeColor.QuickStyle = E.QuickStyle.DarkLine;
        Pego1.PeFont.Fixed = true;
        Pego1.PeFont.MainTitle.Bold = true;
        Pego1.PeFont.Label.Bold = true;
        Pego1.PeConfigure.TextShadows = E.TextShadows.BoldText;
        Pego1.PeConfigure.PrepareImages = true;

        // The mouse wheel zooms, a small overview below shows which part is visible.
        const { Allow, Cursor, Scrollbar } = Pego1.PeUserInterface;
        Pego1.PePlot.ZoomWindow.Show = true;
        Scrollbar.MouseWheelFunction = E.MouseWheelFunction.HorizontalZoom;
        Scrollbar.MouseWheelZoomFactor = 1.4;
        Scrollbar.MouseWheelZoomSmoothness = 5;
        Scrollbar.PinchZoomFactor = 1.15;
        Scrollbar.PinchZoomSmoothness = 2;
        Scrollbar.ScrollingScaleControl = true;
        Scrollbar.MouseDraggingX = true;
        Allow.Zooming = E.AllowZooming.Horizontal;
        Allow.ZoomStyle = E.ZoomStyle.Ro2Not;
        Allow.FocalRect = false;
        Allow.Customization = false;
        Cursor.PromptTracking = true;
        Cursor.PromptLocation = E.CursorPromptLocation.ToolTip;
        Cursor.PromptStyle = E.CursorPromptStyle.XYValues;
        Cursor.TrackingTooltipMaxWidth = 100;

        Pego1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
