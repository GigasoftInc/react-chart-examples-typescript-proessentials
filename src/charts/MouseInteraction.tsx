import { useState } from 'react';
import { PERGB, Pego, type PegoChart } from 'proessentials-react';

const GOLD = PERGB(255, 255, 210, 0);
const SERIES = [
  { name: 'North', color: PERGB(255, 0, 229, 229), at: (p: number) => 500 + Math.sin((p + 3) * Math.PI / 6) * 220 + noise(60) },
  { name: 'South', color: PERGB(255, 0, 255, 0), at: (p: number) => 420 + Math.sin((p + 9) * Math.PI / 6) * 160 + noise(60) },
  { name: 'West', color: PERGB(255, 255, 48, 48), at: (p: number) => 280 + p * 8 + Math.sin(p * Math.PI / 4) * 80 + noise(50) },
  { name: 'Market Share', color: GOLD, at: (p: number) => 48 + Math.sin((p + 1) * Math.PI / 5) * 18 + noise(8) },
];
const MONTHS = ['23', '24'].flatMap(year => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(month => `${month} ${year}`));

export function MouseInteraction() {
  const [status, setStatus] = useState('Move the mouse over points, legend and months.');

  return (
    <>
      <p>{status}</p>
      <Pego
        style={{ height: 520 }}
        onInit={(Pego1, E, control) => {
          Pego1.PeData.Subsets = SERIES.length;
          Pego1.PeData.Points = MONTHS.length;
          SERIES.forEach((series, s) => {
            for (let p = 0; p < MONTHS.length; p++) Pego1.PeData.Y[s][p] = series.at(p);
            Pego1.PeString.SubsetLabels[s] = series.name;
            Pego1.PeColor.SubsetColors[s] = series.color;
          });
          MONTHS.forEach((month, p) => { Pego1.PeString.PointLabels[p] = month; });

          // The market share has the axis on the right side.
          Pego1.PePlot.Method = E.GraphPlottingMethod.PointsPlusSpline;
          Pego1.PePlot.MethodII = E.GraphPlottingMethodII.Line;
          Pego1.PePlot.RYAxisComparisonSubsets = 1;
          Pego1.PePlot.MarkDataPoints = true;
          Pego1.PePlot.DataShadows = E.DataShadows.Shadows;

          Pego1.PeString.MainTitle = 'Regional Sales Performance';
          Pego1.PeString.SubTitle = '';
          Pego1.PeString.XAxisLabel = 'Month';
          Pego1.PeString.YAxisLabel = 'Units Sold';
          Pego1.PeString.RYAxisLabel = 'Market Share (%)';
          Pego1.PeColor.RYAxis = GOLD;
          Pego1.PeColor.BitmapGradientMode = true;
          Pego1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
          Pego1.PeConfigure.BorderTypes = E.TABorder.DropShadow;
          Pego1.PeGrid.InFront = true;
          Pego1.PeGrid.Style = E.GridStyle.Dot;
          Pego1.PeFont.Fixed = true;
          Pego1.PeFont.FontSize = E.FontSize.Large;
          Pego1.PeFont.MainTitle.Bold = true;
          Pego1.PeConfigure.ImageAdjustLeft = 25;
          Pego1.PeConfigure.ImageAdjustRight = 25;
          Pego1.PeConfigure.PrepareImages = true;

          // A drag with the mouse zooms. The middle mouse button moves the zoomed chart.
          const { Allow, Cursor, HotSpot, Scrollbar } = Pego1.PeUserInterface;
          Allow.Zooming = E.AllowZooming.HorzAndVert;
          Allow.ZoomStyle = E.ZoomStyle.Ro2Not;
          Allow.FocalRect = false;
          Allow.Customization = false;
          Scrollbar.MouseDraggingX = true;
          Scrollbar.MouseDraggingY = true;

          // The chart knows what is below the mouse: a point, a name in the legend or a month on the axis.
          HotSpot.Data = true;
          HotSpot.Subset = true;
          HotSpot.Point = true;
          HotSpot.Size = E.HotSpotSize.Large;
          control.canvas.addEventListener('pointermove', () => {
            const { type, data1, data2 } = Pego1.PeFunction.GetHotSpot();
            const value = (s: number, p: number) => `${SERIES[s].name}, ${MONTHS[p]}: ${Pego1.PeData.Y[s][p].toFixed(1)}`;
            if (type === E.HotSpotType.DataPoint) setStatus(`Point: ${value(data1, data2)}`);
            else if (type === E.HotSpotType.Subset) setStatus(`Legend: ${SERIES[data1].name}`);
            else if (type === E.HotSpotType.Point) setStatus(`Month: ${MONTHS[data1]}`);
            else {
              const { x, y } = Cursor.LastMouseMove;
              const nearest = Pego1.PeFunction.SearchSubsetPointIndex(x, y); // x is the series, y the point
              if (nearest.x >= 0) setStatus(`Nearest point: ${value(nearest.x, nearest.y)}`);
            }
          });

          // A click moves the cross to the nearest point.
          Cursor.Mode = E.CursorMode.DataCross;
          Cursor.MouseCursorControl = true;
          Cursor.MouseCursorControlClosestPoint = true;

          // The tooltip shows the position on both axes.
          Cursor.PromptTracking = true;
          Cursor.PromptStyle = E.CursorPromptStyle.XYValues;
          Cursor.PromptLocation = E.CursorPromptLocation.ToolTip;
          Cursor.TrackingCustomDataText = true;
          Cursor.TrackingTooltipMaxWidth = 260;
          Pego1.PeCustomTrackingDataText.add((_, event) => {
            event.trackingText = Cursor.TrackingPromptTrigger === E.TrackingTrigger.MouseMove
              ? bothAxes(Pego1)
              : `${SERIES[Cursor.Subset].name}, ${MONTHS[Cursor.Point]}: ${Pego1.PeData.Y[Cursor.Subset][Cursor.Point].toFixed(1)}`;
          });

          Pego1.PeFunction.ReinitializeResetImage();
        }}
      />
    </>
  );
}

function bothAxes(Pego1: PegoChart) {
  const { x, y } = Pego1.PeUserInterface.Cursor.LastMouseMove;
  if (!Pego1.PeFunction.GetRectGraph().contains({ x, y })) return '';
  const left = Pego1.PeFunction.ConvPixelToGraph(x, y);
  const right = Pego1.PeFunction.ConvPixelToGraph(x, y, { rightAxis: true });
  return `Left ${left.graphY.toFixed(1)} units\nRight ${right.graphY.toFixed(1)} %`;
}

function noise(range: number) {
  return (Math.random() - 0.5) * range;
}
