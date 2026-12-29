import { useEffect, useRef } from 'react';
import { PERGB, Pesgo, type PesgoChart } from 'proessentials-react';

const GROUPS = [
  { name: 'Horsepower', color: PERGB(255, 213, 0, 69) },
  { name: 'Torque', color: PERGB(255, 63, 200, 0) },
  { name: 'Temperature', color: PERGB(255, 212, 168, 0) },
  { name: 'Pressure', color: PERGB(255, 169, 0, 153) },
];
const POINTS = 12;

export function ScatterPlot() {
  const chart = useRef<PesgoChart>(null);
  /** The point that the user drags. */
  const dragged = useRef<{ group: number; point: number } | null>(null);

  useEffect(() => {
    const drop = () => { dragged.current = null; };
    window.addEventListener('pointerup', drop);
    return () => window.removeEventListener('pointerup', drop);
  }, []);

  function drag() {
    if (!chart.current || !dragged.current) return;
    const { PeData, PeFunction, PeUserInterface } = chart.current;
    const mouse = PeUserInterface.Cursor.LastMouseMove;
    const { ok, graphX, graphY } = PeFunction.ConvPixelToGraph(mouse.x, mouse.y);
    if (!ok) return;
    const { group, point } = dragged.current;
    PeData.X[group][point] = graphX;
    PeData.Y[group][point] = graphY;
    PeFunction.ReinitializeResetImage();
  }

  return (
    <Pesgo
      ref={chart}
      style={{ height: 520 }}
      onPointerMove={drag}
      onInit={(Pesgo1, E) => {
        Pesgo1.PeData.Subsets = GROUPS.length;
        Pesgo1.PeData.Points = POINTS;
        GROUPS.forEach((group, s) => {
          for (let p = 0; p < POINTS; p++) {
            Pesgo1.PeData.X[s][p] = 25 + Math.random() * 25;
            Pesgo1.PeData.Y[s][p] = 90 + Math.random() * 25;
          }
          Pesgo1.PeString.SubsetLabels[s] = group.name;
          Pesgo1.PeColor.SubsetColors[s] = group.color;
        });

        Pesgo1.PePlot.Method = E.SGraphPlottingMethod.Point;
        Pesgo1.PePlot.Option.LineShadows = true;
        Pesgo1.PeColor.PointBorderColor = PERGB(100, 0, 0, 0);

        Pesgo1.PeString.MainTitle = 'Test Results';
        Pesgo1.PeString.SubTitle = '';
        Pesgo1.PeString.XAxisLabel = 'Duration';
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

        // A press on a point begins to drag it.
        Pesgo1.PeUserInterface.HotSpot.Data = true;
        Pesgo1.PeUserInterface.HotSpot.Size = E.HotSpotSize.Large;
        Pesgo1.PeDataHotSpot.add((_, event) => {
          dragged.current = { group: Number(event.subset), point: Number(event.point) };
        });

        // The menu offers no curves and areas for single points.
        Pesgo1.PePlot.Allow.Spline = false;
        Pesgo1.PePlot.Allow.PointsPlusSpline = false;
        Pesgo1.PePlot.Allow.BestFitLine = false;
        Pesgo1.PePlot.Allow.BestFitCurve = false;
        Pesgo1.PePlot.Allow.Area = false;
        Pesgo1.PePlot.Allow.SplineArea = false;

        // The tooltip shows X and Y, a drag beside the points zooms. The middle mouse button moves the zoomed chart.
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
