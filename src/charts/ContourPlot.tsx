import { useEffect, useState } from 'react';
import { PERGB, Pesgo } from 'proessentials-react';

const SIZE = 1000;

/** Water blue, land green, mountains gray to white. */
const COLORS = [
  ...Array.from({ length: 11 }, (_, i) => PERGB(255, 0, 31 + i * 21, 95 + i * 15)),
  ...Array.from({ length: 11 }, (_, i) => PERGB(255, 0, 95 + i * 15, 0)),
  ...Array.from({ length: 15 }, (_, i) => PERGB(255, 128 + i * 9, 128 + i * 9, 128 + i * 9)),
];

/** 1000 x 1000 elevations, row by row, in tenths. */
async function loadElevations() {
  const response = await fetch('./data/terrain-1000x1000.bin');
  if (!response.ok) throw new Error(`Elevations: HTTP ${response.status}`);
  return Float32Array.from(new Int16Array(await response.arrayBuffer()), tenths => tenths / 10);
}

export function ContourPlot() {
  const [elevations, setElevations] = useState<Float32Array>();
  useEffect(() => { loadElevations().then(setElevations); }, []);
  if (!elevations) return <div style={{ height: 520 }} />;

  return (
    <Pesgo
      style={{ height: 520 }}
      onInit={(Pesgo1, E) => {
        // X for the columns, Y for the rows, Z for each point of the grid.
        const positions = Float32Array.from({ length: SIZE }, (_, i) => i + 1);
        Pesgo1.PeData.Subsets = SIZE;
        Pesgo1.PeData.Points = SIZE;
        Pesgo1.PeData.DuplicateDataX = E.DuplicateData.PointIncrement;
        Pesgo1.PeData.DuplicateDataY = E.DuplicateData.SubsetIncrement;
        Pesgo1.PeData.X.CopyFrom(positions, 1, SIZE);
        Pesgo1.PeData.Y.CopyFrom(positions, 1, SIZE);
        Pesgo1.PeData.Z.CopyFrom(elevations, SIZE, SIZE);

        // The graphics card draws the contours.
        Pesgo1.PeConfigure.RenderEngine = E.RenderEngine.Direct3D;
        Pesgo1.PeData.ComputeShader = true;
        Pesgo1.PePlot.Allow.ContourColors = true;
        Pesgo1.PePlot.Method = E.SGraphPlottingMethod.ContourColors;
        Pesgo1.PeColor.SubsetColors.clear();
        COLORS.forEach((color, i) => { Pesgo1.PeColor.SubsetColors[i] = color; });

        // The color scale stands on the left side.
        Pesgo1.PeLegend.ContourStyle = true;
        Pesgo1.PeLegend.ContourLegendPrecision = E.ContourLegendPrecision.ZeroDecimals;
        Pesgo1.PeLegend.Location = E.LegendLocation.Left;

        // Ten markers with a text.
        const { Graph } = Pesgo1.PeAnnotation;
        for (let i = 0; i < 10; i++) {
          const x = 1 + Math.random() * SIZE, y = 1 + Math.random() * SIZE;
          [E.GraphAnnotationType.SmallDownTriangleSolid, E.GraphAnnotationType.Pointer].forEach((type, part) => {
            const n = i * 2 + part;
            Graph.X[n] = x;
            Graph.Y[n] = y;
            Graph.Type[n] = type;
            Graph.Text[n] = part ? `Annotation ${i}` : '';
            Graph.Color[n] = PERGB(255, 255, 255, 255);
          });
        }
        Graph.MinSymbolSize = E.MinimumPointSize.Large;
        Graph.MaxSymbolSize = E.MinimumPointSize.Large;
        Pesgo1.PeFont.GraphAnnotationTextSize = 100;
        Pesgo1.PeAnnotation.Show = true;

        Pesgo1.PeString.MainTitle = 'Elevation Example';
        Pesgo1.PeString.SubTitle = '';
        Pesgo1.PeColor.BitmapGradientMode = true;
        Pesgo1.PeColor.QuickStyle = E.QuickStyle.DarkShadow;
        Pesgo1.PeConfigure.BorderTypes = E.TABorder.NoBorder;
        Pesgo1.PeGrid.Configure.AutoMinMaxPadding = 0;
        Pesgo1.PeGrid.InFront = true;
        Pesgo1.PeGrid.Style = E.GridStyle.Dot;
        Pesgo1.PeColor.GridBold = true;
        Pesgo1.PeFont.Fixed = true;
        Pesgo1.PeFont.MainTitle.Bold = true;
        Pesgo1.PeFont.Label.Bold = true;
        Pesgo1.PeConfigure.TextShadows = E.TextShadows.BoldText;
        Pesgo1.PeConfigure.PrepareImages = true;
        Pesgo1.PeConfigure.CacheBmp = true;

        // The mouse wheel zooms, the middle mouse button moves the map.
        const { Allow, Cursor, Menu, Scrollbar } = Pesgo1.PeUserInterface;
        Scrollbar.MouseWheelFunction = E.MouseWheelFunction.HorizontalVerticalZoom;
        Scrollbar.MouseWheelZoomFactor = 1.2;
        Scrollbar.MouseWheelZoomSmoothness = 3;
        Scrollbar.ScrollingHorzZoom = true;
        Scrollbar.ScrollingVertZoom = true;
        Scrollbar.MouseDraggingX = true;
        Scrollbar.MouseDraggingY = true;
        Allow.Zooming = E.AllowZooming.HorzAndVert;
        Allow.ZoomStyle = E.ZoomStyle.Ro2Not;
        Allow.FocalRect = false;
        Allow.Customization = false;
        Menu.PlotMethod = E.MenuControl.Hide;
        Menu.DataShadow = E.MenuControl.Hide;

        // The tooltip shows the elevation below the mouse.
        Cursor.PromptTracking = true;
        Cursor.PromptStyle = E.CursorPromptStyle.XYValues;
        Cursor.PromptLocation = E.CursorPromptLocation.ToolTip;
        Cursor.TrackingCustomDataText = true;
        Pesgo1.PeCustomTrackingDataText.add((_, event) => {
          const { x, y } = Cursor.LastMouseMove;
          const { ok, graphX, graphY } = Pesgo1.PeFunction.ConvPixelToGraph(x, y);
          const column = Math.round(graphX), row = Math.round(graphY);
          event.trackingText = ok ? `X ${column}  Y ${row}  Elevation ${elevations[(row - 1) * SIZE + column - 1]?.toFixed(0)}` : '';
        });

        Pesgo1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
