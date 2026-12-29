import { useState } from 'react';
import { PERGB, Pesgo } from 'proessentials-react';

const GROUPS = [
  { name: 'Horsepower', color: PERGB(255, 213, 0, 69) },
  { name: 'Torque', color: PERGB(255, 63, 200, 0) },
];
const POINTS = 500;
const WHITE = PERGB(255, 255, 255, 255);
const GREEN = PERGB(255, 0, 255, 0);

export function DragMeasureChart() {
  const [size, setSize] = useState('Drag in the chart to measure.');

  return (
    <>
      <Pesgo
        style={{ height: 520 }}
        onInit={(Pesgo1, E, control) => {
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
          Pesgo1.PeGrid.Configure.XAxisScaleControl = E.ScaleControl.Log;
          Pesgo1.PeGrid.Configure.YAxisScaleControl = E.ScaleControl.Log;
          Pesgo1.PeData.Precision = E.DataPrecision.OneDecimal;
          Pesgo1.PePlot.Method = E.SGraphPlottingMethod.Point;

          Pesgo1.PeString.MainTitle = 'Drag to measure, zoom with the mouse wheel';
          Pesgo1.PeString.SubTitle = '';
          Pesgo1.PeString.XAxisLabel = 'Log X';
          Pesgo1.PeString.YAxisLabel = 'Performance';
          Pesgo1.PeColor.BitmapGradientMode = true;
          Pesgo1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
          Pesgo1.PeColor.PointBorderColor = PERGB(100, 0, 0, 0);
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

          // A drag measures, so it does not zoom. The mouse wheel does, and then the scroll bars move the chart.
          const { Allow, Cursor, Scrollbar } = Pesgo1.PeUserInterface;
          Scrollbar.MouseWheelFunction = E.MouseWheelFunction.HorizontalVerticalZoom;
          Scrollbar.MouseWheelZoomSmoothness = 8;
          Scrollbar.ScrollingHorzZoom = true;
          Scrollbar.ScrollingVertZoom = true;
          Allow.Zooming = E.AllowZooming.None;
          Allow.FocalRect = false;
          Allow.Customization = false;
          Cursor.PromptTracking = true;
          Cursor.PromptStyle = E.CursorPromptStyle.XYValues;
          Cursor.PromptLocation = E.CursorPromptLocation.ToolTip;

          Pesgo1.PeFunction.ReinitializeResetImage();

          /** The mouse in the units of the axes, nothing outside of them. */
          function position() {
            const { x, y } = Cursor.LastMouseMove;
            const { ok, graphX, graphY } = Pesgo1.PeFunction.ConvPixelToGraph(x, y);
            return ok && Pesgo1.PeFunction.GetRectGraph().contains({ x, y }) ? { x: graphX, y: graphY } : null;
          }

          // A quick annotation has a negative type. It is drawn on a layer above the chart, and the chart itself is not drawn again.
          const { Graph } = Pesgo1.PeAnnotation;
          function annotate(n: number, type: number, x: number, y: number, color = WHITE, text = '') {
            Graph.X[n] = x;
            Graph.Y[n] = y;
            Graph.Type[n] = -(type + 1);
            Graph.Color[n] = color;
            Graph.Text[n] = text;
          }

          const { TopLeft, BottomRight, RoundRectFill, RoundRectMedium, NoSymbol } = E.GraphAnnotationType;
          let start: { x: number; y: number } | null = null;

          control.canvas.addEventListener('pointerdown', event => {
            if (event.button !== 0) return;
            start = position();
            if (!start) return;
            control.canvas.setPointerCapture(event.pointerId);
            Cursor.PromptStyle = E.CursorPromptStyle.None;
          });

          control.canvas.addEventListener('pointermove', () => {
            const end = start && position();
            if (!start || !end) return;
            const left = Math.min(start.x, end.x), right = Math.max(start.x, end.x);
            const bottom = Math.min(start.y, end.y), top = Math.max(start.y, end.y);
            const width = (right - left).toFixed(1), height = (top - bottom).toFixed(1);

            annotate(0, TopLeft, left, top);
            annotate(1, BottomRight, right, bottom);
            annotate(2, RoundRectFill, right, bottom, PERGB(70, 198, 198, 198));
            Graph.GradientStyle[2] = E.PlotGradientStyle.RadialBottomRight;
            Graph.GradientColor[2] = PERGB(170, 255, 255, 255);
            annotate(3, RoundRectMedium, right, bottom);
            // On a log scale the middle of two values is the root of their product.
            annotate(4, NoSymbol, Math.sqrt(left * right), top, GREEN, `|c<~ ${width} ~>`);
            annotate(5, NoSymbol, right, Math.sqrt(bottom * top), GREEN, `|D<~ ${height} ~>`);
            Graph.TextSize = 120;
            Graph.Show = true;
            Pesgo1.PeAnnotation.Show = true;
            Pesgo1.PeAnnotation.ShowingQuickAnnotations = true;
            control.drawQuick();
            setSize(`Width ${width}, height ${height}`);
          });

          control.canvas.addEventListener('pointerup', () => {
            if (!start) return;
            start = null;
            Pesgo1.PeAnnotation.ShowingQuickAnnotations = false;
            Pesgo1.PeAnnotation.HidingQuickAnnotations = true;
            Cursor.PromptStyle = E.CursorPromptStyle.XYValues;
            control.endQuick();
          });
        }}
      />
      <p>{size}</p>
    </>
  );
}
