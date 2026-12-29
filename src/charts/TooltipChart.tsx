import { useRef, useState } from 'react';
import { PERGB, Pego, type PegoChart } from 'proessentials-react';

const STATES = [
  { name: 'Texas', color: PERGB(255, 240, 50, 105) },
  { name: 'Florida', color: PERGB(255, 63, 200, 0) },
  { name: 'Washington', color: PERGB(255, 212, 168, 0) },
  { name: 'California', color: PERGB(255, 215, 80, 200) },
];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function TooltipChart() {
  const chart = useRef<PegoChart>(null);
  const [position, setPosition] = useState('Move the mouse over the chart.');

  function showPosition() {
    const mouse = chart.current && valuesAtMouse(chart.current);
    setPosition(mouse ? `${MONTHS[Math.round(mouse.x) - 1]}: ${mouse.left.toFixed(2)}` : 'Outside the grid.');
  }

  return (
    <>
      <Pego
        ref={chart}
        style={{ height: 520 }}
        onMouseMove={showPosition}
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

          // The last state is a line with its own axis on the right side.
          Pego1.PePlot.Method = E.GraphPlottingMethod.Point;
          Pego1.PePlot.MethodII = E.GraphPlottingMethodII.Line;
          Pego1.PePlot.RYAxisComparisonSubsets = 1;
          Pego1.PeLegend.SubsetLineTypes[3] = E.LineType.MediumSolid;
          Pego1.PeLegend.SubsetPointTypes[0] = E.PointType.DotSolid;
          Pego1.PeLegend.SubsetPointTypes[1] = E.PointType.UpTriangleSolid;
          Pego1.PeLegend.SubsetPointTypes[2] = E.PointType.SquareSolid;
          Pego1.PeTable.Show = E.GraphPlusTable.Both;
          Pego1.PeData.Precision = E.DataPrecision.OneDecimal;

          Pego1.PeString.MainTitle = 'Units Sold per Month';
          Pego1.PeString.SubTitle = '';
          Pego1.PeString.XAxisLabel = 'Month';
          Pego1.PeString.YAxisLabel = 'Units Sold';

          Pego1.PeColor.BitmapGradientMode = true;
          Pego1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
          Pego1.PeColor.PointBorderColor = PERGB(100, 0, 0, 0);
          Pego1.PePlot.Option.LineShadows = true;
          Pego1.PeGrid.Style = E.GridStyle.Dot;
          Pego1.PeLegend.SimplePoint = true;
          Pego1.PeLegend.SimpleLine = true;
          Pego1.PeLegend.Style = E.LegendStyle.OneLine;
          Pego1.PeFont.Fixed = true;
          Pego1.PeFont.FontSize = E.FontSize.Large;
          Pego1.PeFont.MainTitle.Bold = true;
          Pego1.PeFont.Label.Bold = true;
          Pego1.PeConfigure.TextShadows = E.TextShadows.BoldText;
          Pego1.PeConfigure.ImageAdjustLeft = 20;
          Pego1.PeConfigure.ImageAdjustRight = 20;
          Pego1.PeConfigure.PrepareImages = true;

          // A cross marks one point. A click moves it to the point that is closest to the mouse, the arrow keys move it too.
          const { Cursor } = Pego1.PeUserInterface;
          Cursor.Mode = E.CursorMode.DataCross;
          Cursor.MouseCursorControl = true;
          Cursor.MouseCursorControlClosestPoint = true;
          Pego1.PeUserInterface.HotSpot.Data = true;

          // The tooltip has a text of its own.
          Cursor.PromptTracking = true;
          Cursor.PromptLocation = E.CursorPromptLocation.ToolTip;
          Cursor.PromptStyle = E.CursorPromptStyle.XYValues;
          Cursor.TrackingCustomDataText = true;
          Cursor.TrackingTooltipMaxWidth = 250;
          Pego1.PeCustomTrackingDataText.add((_, event) => {
            if (Cursor.TrackingPromptTrigger === E.TrackingTrigger.MouseMove) {
              const mouse = valuesAtMouse(Pego1);
              if (mouse) event.trackingText = `Left Y <- ${mouse.left.toFixed(2)}   ${mouse.right.toFixed(2)} -> Right Y`;
            } else {
              const value = Pego1.PeData.Y[Cursor.Subset][Cursor.Point].toFixed(2);
              event.trackingText = Cursor.Subset < 3 ? `Left Y <- ${value}` : `${value} -> Right Y`;
            }
          });

          Pego1.PeUserInterface.Allow.Zooming = E.AllowZooming.HorzAndVert;
          Pego1.PeUserInterface.Allow.ZoomStyle = E.ZoomStyle.Ro2Not;
          Pego1.PeUserInterface.Scrollbar.MouseDraggingX = true;
          Pego1.PeUserInterface.Scrollbar.MouseDraggingY = true;
          Pego1.PeUserInterface.Allow.FocalRect = false;
          Pego1.PeUserInterface.Allow.Customization = false;

          Pego1.PeFunction.ReinitializeResetImage();
        }}
      />
      <p>{position}</p>
    </>
  );
}

/** The position of the mouse in the units of both axes, nothing outside the grid. */
function valuesAtMouse(Pego1: PegoChart) {
  const { x, y } = Pego1.PeUserInterface.Cursor.LastMouseMove;
  if (!Pego1.PeFunction.GetRectGraph().contains({ x, y })) return null;
  const left = Pego1.PeFunction.ConvPixelToGraph(x, y);
  const right = Pego1.PeFunction.ConvPixelToGraph(x, y, { rightAxis: true });
  return left.ok && right.ok ? { x: left.graphX, left: left.graphY, right: right.graphY } : null;
}
