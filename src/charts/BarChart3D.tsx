import { useEffect, useState } from 'react';
import { PERGB, Pe3do } from 'proessentials-react';

const SIZE = 15;
const COLORS = [
  PERGB(216, 0, 148, 0), PERGB(216, 148, 0, 0), PERGB(216, 0, 0, 148), PERGB(216, 148, 148, 0), PERGB(216, 0, 148, 148),
  PERGB(216, 0, 182, 0), PERGB(216, 182, 0, 0), PERGB(216, 0, 0, 182), PERGB(216, 182, 182, 0), PERGB(216, 0, 182, 182),
  PERGB(216, 0, 198, 0), PERGB(216, 198, 0, 0), PERGB(216, 0, 0, 198), PERGB(216, 198, 198, 0), PERGB(216, 0, 198, 148),
];

/** 15 rows of 15 heights, a small part of a terrain with 101 x 101 elevations in tenths. */
async function loadRows() {
  const response = await fetch('./data/terrain-101x101.bin');
  if (!response.ok) throw new Error(`Elevations: HTTP ${response.status}`);
  const terrain = new Int16Array(await response.arrayBuffer());
  return Array.from({ length: SIZE }, (_, row) =>
    Array.from({ length: SIZE }, (_, column) => terrain[(66 + row) * 101 + 56 + column] / 10));
}

export function BarChart3D() {
  const [rows, setRows] = useState<number[][]>();
  useEffect(() => { loadRows().then(setRows); }, []);
  if (!rows) return <div style={{ height: 520 }} />;

  return (
    <Pe3do
      style={{ height: 520 }}
      onInit={(Pe3do1, E) => {
        Pe3do1.PePlot.PolyMode = E.PolyMode.ThreeDBar;

        // Y is the height of a bar. X and Z only count the columns and rows.
        Pe3do1.PeData.Subsets = SIZE;
        Pe3do1.PeData.Points = SIZE;
        Pe3do1.PeColor.SubsetColors.clear();
        rows.forEach((heights, row) => {
          heights.forEach((height, column) => {
            Pe3do1.PeData.X[row][column] = column + 1;
            Pe3do1.PeData.Y[row][column] = height;
            Pe3do1.PeData.Z[row][column] = row + 1;
          });
          Pe3do1.PeColor.SubsetColors[row] = COLORS[row];
          Pe3do1.PeString.SubsetLabels[row] = `Row ${row + 1}`;
          Pe3do1.PeString.PointLabels[row] = `Col ${row + 1}`;
        });
        Pe3do1.PeData.Precision = E.DataPrecision.NoDecimals;

        // Ten bars with a text above them. The first bar begins at 1, its middle is at 1.5.
        const { Graph, Table } = Pe3do1.PeAnnotation;
        for (let i = 0; i < 10; i++) {
          const row = Math.floor(Math.random() * SIZE), column = Math.floor(Math.random() * SIZE);
          [E.GraphAnnotationType.DiamondSolid, E.GraphAnnotationType.Pointer].forEach((type, part) => {
            const n = i * 2 + part;
            Graph.X[n] = column + 1.5;
            Graph.Y[n] = rows[row][column];
            Graph.Z[n] = row + 1.5;
            Graph.Type[n] = type;
            Graph.Text[n] = part ? `|lAnnotation ${i}` : '';
            Graph.Color[n] = PERGB(255, 255, 255, 255);
          });
        }
        Graph.SymbolObstacles = true; // a text keeps away from the bars
        Graph.LeftJustificationOutside = true;
        Graph.Show = true;
        Pe3do1.PeAnnotation.Show = true;
        Pe3do1.PeFont.GraphAnnotationTextSize = 110;

        // A table with the colors of the rows, the user can drag it.
        Table.Rows = SIZE;
        Table.Columns = 2;
        COLORS.forEach((color, row) => {
          Table.Type[row][0] = E.LegendAnnotationType.LargeSquareSolid;
          Table.Color[row][0] = color;
          Table.Text[row][1] = `Row ${row + 1}`;
          Table.Color[row][1] = PERGB(255, 220, 220, 220);
        });
        Table.Location = E.TALocation.LeftCenter;
        Table.Moveable = E.TAMoveable.Full;
        Table.Border = E.TABorder.NoBorder;
        Table.BackColor = PERGB(200, 30, 30, 30);
        Table.TextSize = 90;
        Table.Show = true;
        Pe3do1.PeLegend.SimplePoint = true;

        // Where the camera and the light stand.
        Pe3do1.PeUserInterface.Scrollbar.ViewingHeight = 19;
        Pe3do1.PeUserInterface.Scrollbar.DegreeOfRotation = 338;
        Pe3do1.PePlot.Option.DxZoomMin = -2;
        Pe3do1.PePlot.Option.DxZoomMax = 1.5;
        Pe3do1.PePlot.Option.DxViewportPanFactor = 2;
        Pe3do1.PeFunction.SetLight(0, 4.6, 0.8, 9.5);
        Pe3do1.PePlot.Option.LightStrength = 0.65;

        Pe3do1.PeString.MainTitle = '';
        Pe3do1.PeString.SubTitle = '||Mouse Wheel zooms. Mouse Drag rotates. Mouse Drag+SHIFT shifts image. ';
        Pe3do1.PeString.MultiSubTitles[0] = '||Double Click start/stop Rotation. Mouse Drag+MIDDLE rotates light. ';

        Pe3do1.PeColor.BitmapGradientMode = true;
        Pe3do1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
        Pe3do1.PeConfigure.RenderEngine = E.RenderEngine.Direct3D;
        Pe3do1.PeFont.Fixed = true;
        Pe3do1.PeFont.FontSize = E.FontSize.Medium;
        Pe3do1.PeFont.Label.Bold = true;
        Pe3do1.PeConfigure.TextShadows = E.TextShadows.BoldText;
        Pe3do1.PeConfigure.ImageAdjustLeft = 100;
        Pe3do1.PeConfigure.ImageAdjustRight = 100;
        Pe3do1.PeConfigure.ImageAdjustBottom = 100;
        Pe3do1.PeConfigure.PrepareImages = true;
        Pe3do1.PeConfigure.CacheBmp = true;

        // A drag turns the chart. With Cursor.PromptTracking a tooltip shows the height of a bar, but then the drag has to begin beside the bars.
        const { Allow, Menu, Scrollbar } = Pe3do1.PeUserInterface;
        Scrollbar.MouseDraggingX = true;
        Scrollbar.MouseDraggingY = true;
        Scrollbar.MouseWheelZoomFactor = 3.75;
        Scrollbar.MouseWheelZoomSmoothness = 4;
        Scrollbar.ScrollSmoothness = 4;
        Scrollbar.PinchZoomSmoothness = 2;
        Allow.FocalRect = false;
        Menu.PlotMethod = E.MenuControl.Hide;
        Menu.ShowLegend = E.MenuControl.Hide;
        Menu.ShowWireFrame = E.MenuControl.Hide;

        Pe3do1.PeFunction.Force3dxVerticeRebuild = true;
        Pe3do1.PeFunction.Force3dxAnnotVerticeRebuild = true;
        Pe3do1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
