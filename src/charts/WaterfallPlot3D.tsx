import { useEffect, useState } from 'react';
import { PERGB, Pe3do } from 'proessentials-react';

const SIZE = 101;
const MARKED = 10;

/** 101 curves with 101 points: elevations, row by row, in tenths. */
async function loadCurves() {
  const response = await fetch('./data/terrain-101x101.bin');
  if (!response.ok) throw new Error(`Elevations: HTTP ${response.status}`);
  return Float32Array.from(new Int16Array(await response.arrayBuffer()), tenths => tenths / 10);
}

export function WaterfallPlot3D() {
  const [curves, setCurves] = useState<Float32Array>();
  useEffect(() => { loadCurves().then(setCurves); }, []);
  if (!curves) return <div style={{ height: 520 }} />;

  return (
    <Pe3do
      style={{ height: 520 }}
      onInit={(Pe3do1, E) => {
        // One curve for each subset, method three fills the area below it.
        Pe3do1.PePlot.PolyMode = E.PolyMode.Scatter;
        Pe3do1.PePlot.Allow.Area = true;
        Pe3do1.PePlot.Method = E.ThreeDGraphPlottingMethod.Three;

        // X along a curve, Y the height, Z from one curve to the next.
        const x = (point: number) => 101 + point;
        const z = (curve: number) => 151 + curve;
        Pe3do1.PeData.Subsets = SIZE;
        Pe3do1.PeData.Points = SIZE;
        Pe3do1.PeData.X.CopyFrom(curves.map((_, i) => x(i % SIZE)), SIZE, SIZE);
        Pe3do1.PeData.Y.CopyFrom(curves, SIZE, SIZE);
        Pe3do1.PeData.Z.CopyFrom(curves.map((_, i) => z(Math.floor(i / SIZE))), SIZE, SIZE);

        // The colors follow the height.
        Pe3do1.PePlot.Option.WaterfallContours = true;
        Pe3do1.PePlot.Option.WaterfallBorders = true;
        Pe3do1.PeColor.ContourColorBlends = 20;
        Pe3do1.PeColor.ContourColorAlpha = 255;
        Pe3do1.PeColor.ContourColorSet = E.ContourColorSet.BlueCyanGreenYellowBrownWhite;
        Pe3do1.PeColor.BarBorderColor = PERGB(255, 0, 0, 0);
        for (let curve = 0; curve < SIZE; curve++) Pe3do1.PePlot.SubsetLineTypes[curve] = E.LineType.MediumThinSolid;
        Pe3do1.PePlot.LinesOrTubes = E.LinesOrTubes.AllTubes;
        Pe3do1.PePlot.Option.TubeThicknessMin = 0.65;
        Pe3do1.PeLegend.SubsetsToLegend[0] = -1;

        const { Graph } = Pe3do1.PeAnnotation;
        const { StartPoly, AddPolyPoint, EndPolylineThick, DiamondSolid, Pointer } = E.GraphAnnotationType;
        let n = 0;
        const add = (type: number, curve: number, point: number, color: number, above = 0, text = '') => {
          Graph.X[n] = x(point);
          Graph.Y[n] = curves[curve * SIZE + point] + above;
          Graph.Z[n] = z(curve);
          Graph.Type[n] = type;
          Graph.Text[n] = text;
          Graph.Color[n] = color;
          n++;
        };
        // Ten points with a text.
        const white = PERGB(255, 255, 255, 255);
        for (let i = 0; i < 10; i++) {
          const curve = Math.floor(Math.random() * SIZE), point = Math.floor(Math.random() * SIZE);
          add(DiamondSolid, curve, point, white);
          add(Pointer, curve, point, white, 0, `|lAnnotation ${i}`);
        }
        // A red line marks one curve.
        const red = PERGB(255, 255, 0, 0);
        for (let point = 0; point < SIZE; point++) {
          add(point === 0 ? StartPoly : point < SIZE - 1 ? AddPolyPoint : EndPolylineThick, MARKED, point, red, 20);
        }
        Graph.SymbolObstacles = true;
        Graph.LeftJustificationOutside = true;
        Graph.AnnotationTextFixedSize = true;
        Graph.SizeCntl = 1.2;
        Graph.Show = true;
        Pe3do1.PeAnnotation.InFront = false;
        Pe3do1.PeAnnotation.Show = true;
        Pe3do1.PeFont.GraphAnnotationTextSize = 110;

        // Where the camera stands.
        Pe3do1.PeUserInterface.Scrollbar.ViewingHeight = 36;
        Pe3do1.PeUserInterface.Scrollbar.DegreeOfRotation = 210;
        Pe3do1.PePlot.Option.DxZoom = 0.47;
        Pe3do1.PePlot.Option.DxZoomMin = -2;
        Pe3do1.PePlot.Option.DxZoomMax = 2;
        Pe3do1.PePlot.Option.DxViewportPanFactor = 2;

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

        const { Allow, Menu, Scrollbar } = Pe3do1.PeUserInterface;
        Scrollbar.MouseDraggingX = true;
        Scrollbar.MouseDraggingY = true;
        Scrollbar.MouseWheelZoomFactor = 3.75;
        Scrollbar.MouseWheelZoomSmoothness = 6;
        Scrollbar.ScrollSmoothness = 6;
        Scrollbar.PinchZoomSmoothness = 3;
        Allow.FocalRect = false;
        Menu.ShowLegend = E.MenuControl.Hide;
        Menu.ShowWireFrame = E.MenuControl.Hide;

        Pe3do1.PeFunction.Force3dxVerticeRebuild = true;
        Pe3do1.PeFunction.Force3dxAnnotVerticeRebuild = true;
        Pe3do1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
