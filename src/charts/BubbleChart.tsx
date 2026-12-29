import { useState } from 'react';
import { PERGB, Pesgo } from 'proessentials-react';

const GROUPS = [
  { name: 'Horsepower', color: PERGB(150, 230, 30, 90) },
  { name: 'Torque', color: PERGB(150, 63, 200, 0) },
  { name: 'Temperature', color: PERGB(150, 230, 185, 0) },
  { name: 'Pressure', color: PERGB(150, 215, 80, 200) },
];
const BUBBLES = 12;

export function BubbleChart() {
  const [selected, setSelected] = useState('Click the center of a bubble to see its values.');

  return (
    <>
      <Pesgo
        style={{ height: 520 }}
        onInit={(Pesgo1, E) => {
          // X and Y place each bubble, Z is its size.
          Pesgo1.PeData.Subsets = GROUPS.length;
          Pesgo1.PeData.Points = BUBBLES;
          GROUPS.forEach((group, s) => {
            for (let p = 0; p < BUBBLES; p++) {
              Pesgo1.PeData.X[s][p] = 25 + Math.random() * 25;
              Pesgo1.PeData.Y[s][p] = 90 + Math.random() * 25;
              Pesgo1.PeData.Z[s][p] = 10 + Math.random() * 25;
            }
            Pesgo1.PeString.SubsetLabels[s] = group.name;
            Pesgo1.PeColor.SubsetColors[s] = group.color;
          });

          Pesgo1.PePlot.Allow.Bubble = true;
          Pesgo1.PePlot.Method = E.SGraphPlottingMethod.Bubble;

          Pesgo1.PeString.MainTitle = 'Test Results';
          Pesgo1.PeString.SubTitle = '';
          Pesgo1.PeString.XAxisLabel = 'Duration';
          Pesgo1.PeString.YAxisLabel = 'Performance';

          Pesgo1.PeColor.BitmapGradientMode = true;
          Pesgo1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
          Pesgo1.PeColor.PointBorderColor = PERGB(100, 0, 0, 0);
          Pesgo1.PePlot.Option.LineShadows = true;
          Pesgo1.PeGrid.Style = E.GridStyle.Dot;
          Pesgo1.PeGrid.Configure.AutoMinMaxPadding = 1;
          Pesgo1.PeLegend.Style = E.LegendStyle.OneLine;
          Pesgo1.PeFont.Fixed = true;
          Pesgo1.PeFont.FontSize = E.FontSize.Large;
          Pesgo1.PeFont.MainTitle.Bold = true;
          Pesgo1.PeFont.Label.Bold = true;
          Pesgo1.PeConfigure.TextShadows = E.TextShadows.BoldText;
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

          // The menu offers no curves and areas for single bubbles.
          Pesgo1.PePlot.Allow.Spline = false;
          Pesgo1.PePlot.Allow.PointsPlusSpline = false;
          Pesgo1.PePlot.Allow.BestFitLine = false;
          Pesgo1.PePlot.Allow.BestFitCurve = false;
          Pesgo1.PePlot.Allow.Area = false;
          Pesgo1.PePlot.Allow.SplineArea = false;

          // A click on the center of a bubble puts its values into the React state.
          Pesgo1.PeUserInterface.HotSpot.Data = true;
          Pesgo1.PeUserInterface.HotSpot.Size = E.HotSpotSize.Large;
          Pesgo1.PeDataHotSpot.add((_, event) => {
            const s = Number(event.subset), p = Number(event.point);
            const { X, Y, Z } = Pesgo1.PeData;
            const [x, y, size] = [X, Y, Z].map(values => values[s][p].toFixed(1));
            setSelected(`${GROUPS[s].name}: duration ${x}, performance ${y}, size ${size}`);
          });

          Pesgo1.PeFunction.ReinitializeResetImage();
        }}
      />
      <p>{selected}</p>
    </>
  );
}
