import { PERGB, Pe3do } from 'proessentials-react';

/** Ten spirals: how fast x, y and z turn, the middle of y and z, and how far y swings. */
const GROUPS = [
  { color: PERGB(255, 198, 198, 0), turn: [0.24, 0.22, 0.08], y: 5100, z: 5000, swing: 35 },
  { color: PERGB(255, 0, 198, 198), turn: [0.24, 0.08, 0.08], y: 5109.9, z: 5000, swing: 35 },
  { color: PERGB(255, 0, 198, 0), turn: [0.14, 0.2, 0.16], y: 5221.5, z: 5020, swing: 35 },
  { color: PERGB(255, 198, 0, 0), turn: [0.14, 0.1, 0.16], y: 5228.5, z: 5020, swing: 35 },
  { color: PERGB(255, 0, 0, 198), turn: [0.07, 0.08, 0.09], y: 5001.8, z: 5020, swing: 35 },
  { color: PERGB(255, 192, 192, 192), turn: [0.07, 0.2, 0.09], y: 5001.2, z: 5020, swing: 35 },
  { color: PERGB(255, 198, 0, 198), turn: [0.12, 0.3, 0.36], y: 5227.4, z: 4980, swing: 35 },
  { color: PERGB(255, 200, 198, 150), turn: [0.12, 0.2, 0.36], y: 5213.8, z: 4980, swing: 35 },
  { color: PERGB(255, 150, 150, 140), turn: [0.14, 0.1, 0.16], y: 5045.6, z: 4980, swing: 25, flat: true },
  { color: PERGB(255, 0, 206, 210), turn: [0.14, 0.2, 0.16], y: 5031.5, z: 4980, swing: 55, flat: true },
];
const POINTS = 500;

export function ScatterPlot3D() {
  return (
    <Pe3do
      style={{ height: 520 }}
      onInit={(Pe3do1, E) => {
        Pe3do1.PePlot.PolyMode = E.PolyMode.Scatter;
        Pe3do1.PeConfigure.RenderEngine = E.RenderEngine.Direct3D;

        const { X, Y, Z } = Pe3do1.PeData;
        Pe3do1.PeData.Subsets = GROUPS.length;
        Pe3do1.PeData.Points = POINTS;
        Pe3do1.PeColor.SubsetColors.clear();
        GROUPS.forEach(({ color, turn, y, z, swing, flat }, s) => {
          for (let p = 0; p < POINTS; p++) {
            const x = 5000 + 5 * Math.cos(p * turn[0]);
            X[s][p] = flat ? x + 20 : x * (p + 1);
            Y[s][p] = y + swing * Math.cos(p * turn[1]);
            Z[s][p] = z + 5 * Math.sin(p * turn[2]);
          }
          Pe3do1.PeString.SubsetLabels[s] = `Data ${s + 1}`;
          Pe3do1.PeColor.SubsetColors[s] = color;
          Pe3do1.PePlot.SubsetPointTypes[s] = E.PointType.DotSolid;
        });

        Pe3do1.PePlot.Method = E.ThreeDGraphPlottingMethod.Zero; // points without lines
        Pe3do1.PePlot.PointSize = E.PointSize.Small;
        Pe3do1.PeGrid.Configure.XAxisScaleControl = E.ScaleControl.Log;
        Pe3do1.PeGrid.Configure.YAxisScaleControl = E.ScaleControl.Log;
        Pe3do1.PeGrid.Configure.ZAxisScaleControl = E.ScaleControl.Log;

        // Ten points with a text.
        const { Graph, Table } = Pe3do1.PeAnnotation;
        for (let i = 0; i < 10; i++) {
          const s = Math.floor(Math.random() * GROUPS.length), p = Math.floor(Math.random() * POINTS);
          [E.GraphAnnotationType.LargeDotSolid, E.GraphAnnotationType.Pointer].forEach((type, part) => {
            const n = i * 2 + part;
            Graph.X[n] = X[s][p];
            Graph.Y[n] = Y[s][p];
            Graph.Z[n] = Z[s][p];
            Graph.Type[n] = type;
            Graph.Text[n] = part ? `|lAnnotation ${i}` : '';
            Graph.Color[n] = PERGB(255, 0, 255, 0);
          });
        }
        Graph.SymbolObstacles = true; // a text keeps away from the points
        Graph.LeftJustificationOutside = true;
        Graph.Show = true;
        Pe3do1.PeAnnotation.Show = true;
        Pe3do1.PeFont.GraphAnnotationTextSize = 86;

        // A table with the colors of the groups, the user can drag it.
        Table.Rows = GROUPS.length;
        Table.Columns = 2;
        GROUPS.forEach(({ color }, s) => {
          Table.Type[s][0] = E.LegendAnnotationType.DotSolid;
          Table.Color[s][0] = color;
          Table.Text[s][1] = `Data ${s + 1}`;
          Table.Color[s][1] = PERGB(255, 229, 229, 229);
        });
        Table.Location = E.TALocation.RightCenter;
        Table.Moveable = E.TAMoveable.Full;
        Table.Border = E.TABorder.NoBorder;
        Table.BackColor = PERGB(200, 30, 30, 30);
        Table.TextSize = 90;
        Table.Show = true;
        Pe3do1.PeLegend.SimplePoint = true;
        Pe3do1.PeLegend.Show = false;

        // Where the camera stands.
        Pe3do1.PeUserInterface.Scrollbar.ViewingHeight = 35;
        Pe3do1.PeUserInterface.Scrollbar.DegreeOfRotation = 68;
        Pe3do1.PePlot.Option.DxFitControlShape = false;
        Pe3do1.PePlot.Option.DxFOV = 8;
        Pe3do1.PePlot.Option.DxZoom = -5;
        Pe3do1.PePlot.Option.DxZoomMin = -16;
        Pe3do1.PePlot.Option.DxZoomMax = 20;
        Pe3do1.PePlot.Option.DxViewportPanFactor = 1.1;
        Pe3do1.PePlot.Option.DxViewportY = 0;
        Pe3do1.PeGrid.Option.GridAspectY = 0.5;

        Pe3do1.PeString.MainTitle = 'LOG + Isometric Perspective';
        Pe3do1.PeString.SubTitle = '||Mouse Wheel zooms. Mouse Drag rotates. Mouse Drag+SHIFT shifts image. ';
        Pe3do1.PeString.MultiSubTitles[0] = '||Double Click start/stop Rotation. Mouse Drag+MIDDLE rotates light. ';

        Pe3do1.PeColor.BitmapGradientMode = true;
        Pe3do1.PeColor.QuickStyle = E.QuickStyle.DarkShadow;
        Pe3do1.PeColor.GraphForeground = PERGB(255, 229, 229, 229);
        Pe3do1.PeColor.XZBackColor = PERGB(255, 85, 85, 85);
        Pe3do1.PeColor.YBackColor = PERGB(255, 85, 85, 85);
        Pe3do1.PePlot.Option.LightStrength = 0.65;
        Pe3do1.PeFont.Fixed = true;
        Pe3do1.PeFont.FontSize = E.FontSize.Large;
        Pe3do1.PeFont.Label.Bold = true;
        Pe3do1.PeConfigure.TextShadows = E.TextShadows.BoldText;
        Pe3do1.PeConfigure.PrepareImages = true;
        Pe3do1.PeConfigure.CacheBmp = true;

        // The tooltip shows the values of the point below the mouse, and the point turns red.
        const { Allow, Cursor, Scrollbar } = Pe3do1.PeUserInterface;
        Cursor.PromptTracking = true;
        Cursor.PromptStyle = E.CursorPromptStyle.XYZValues;
        Cursor.PromptLocation = E.CursorPromptLocation.ToolTip;
        Cursor.HighlightColor = PERGB(255, 255, 0, 0);
        Scrollbar.MouseDraggingX = true;
        Scrollbar.MouseDraggingY = true;
        Scrollbar.MouseWheelZoomFactor = 1.5;
        Scrollbar.MouseWheelZoomSmoothness = 4;
        Scrollbar.ScrollSmoothness = 2;
        Scrollbar.PinchZoomSmoothness = 2;
        Scrollbar.PinchZoomFactor = 0.15;
        Allow.FocalRect = false;

        Pe3do1.PeFunction.Force3dxVerticeRebuild = true;
        Pe3do1.PeFunction.Force3dxAnnotVerticeRebuild = true;
        Pe3do1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
