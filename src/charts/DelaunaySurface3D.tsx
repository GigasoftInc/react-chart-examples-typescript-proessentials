import { PERGB, Pe3do } from 'proessentials-react';

/** 70 readings of a sound meter at free positions: x, y and the level in dBA. */
const READINGS = `
  5.4442 0.5804 92.5, 5.8977 0.575 90.6, 6.3233 0.5605 91.6, 6.4761 0.5462 89.2, 6.6053 0.5123 88.6, 6.824 0.4598 88.2, 6.9147 0.4009 88.9, 6.9588
  0.3404 89.5, 5.1815 0.5639 92.5, 5.7276 0.5371 90.2, 6.0297 0.5068 87.5, 6.2529 0.4468 87.6, 6.3437 0.3869 87.6, 6.3803 0.3228 88.2, 4.4491 0.542
  94.1, 4.9551 0.5278 91.8, 5.2962 0.4951 88.4, 5.537 0.4303 89.8, 5.666 0.3727 88, 5.7491 0.3097 87.2, 3.7003 0.5193 96.7, 3.9322 0.5133 94.4,
  4.4689 0.4861 92, 4.8272 0.4238 88.3, 4.9464 0.3588 85.9, 5.0198 0.2976 86.7, 2.5603 0.4969 100.1, 3.0692 0.4708 96.1, 3.6135 0.4109 90.9, 3.7989
  0.3404 87.2, 3.9082 0.274 85.8, 1.4865 0.4859 100.4, 2.5466 0.4621 98.6, 2.7976 0.4319 95.6, 3.0505 0.3999 92, 3.2739 0.3354 89, 3.3828 0.2638
  85.7, 0.9933 0.4704 100.2, 1.698 0.4685 100.8, 2.0066 0.456 99.3, 2.305 0.4241 89.9, 2.4957 0.3926 94.7, 2.7648 0.328 89.9, 2.8721 0.254 89.4,
  0.6493 0.4616 99.1, 1.3189 0.4477 99.8, 1.7012 0.4173 98.4, 1.891 0.3855 97, 2.1227 0.3188 91.8, 2.2464 0.2505 89.5, 2.3047 0.2177 87.2, 0.3009
  0.4459 97.8, 0.5049 0.437 98.5, 0.8784 0.4086 98.7, 1.0941 0.374 98.4, 1.4086 0.3089 95.6, 1.5914 0.2394 91.5, 1.6652 0.2066 88.9, 0.4424 0.4017
  97.2, 0.6052 0.3701 97.3, 0.9054 0.3028 97.1, 1.1998 0.2337 93.3, 1.2884 0.1993 94.4, 0.3997 0.3658 96.5, 0.702 0.2994 95.9, 0.9268 0.2299 95.3,
  0.0101 0.1944 94.1, 0.1659 0.289 93.6, 0.3541 0.22 93.5, 0.4287 0.184 93
`.split(',').map(reading => reading.trim().split(/\s+/).map(Number));

/** From quiet to loud: blue to red, and purple at the top. */
const COLORS = [
  PERGB(255, 0, 0, 255), PERGB(255, 17, 211, 214), PERGB(255, 0, 255, 0), PERGB(255, 255, 255, 0),
  PERGB(255, 245, 181, 5), PERGB(255, 255, 0, 0), PERGB(255, 0, 55, 155),
];

export function DelaunaySurface3D() {
  return (
    <Pe3do
      style={{ height: 520 }}
      onInit={(Pe3do1, E) => {
        // The chart connects the points to triangles. The level is the height, so it is Y in 3D.
        const { Graph } = Pe3do1.PeAnnotation;
        Pe3do1.PePlot.PolyMode = E.PolyMode.SurfacePolygons;
        Pe3do1.PePlot.Option.Delaunay3D = true;
        Pe3do1.PePlot.Method = E.ThreeDGraphPlottingMethod.Four;
        Pe3do1.PeData.Subsets = 1;
        Pe3do1.PeData.Points = READINGS.length;
        READINGS.forEach(([x, z, level], p) => {
          Pe3do1.PeData.X[0][p] = x;
          Pe3do1.PeData.Y[0][p] = level;
          Pe3do1.PeData.Z[0][p] = z;
          Graph.X[p] = x;
          Graph.Y[p] = level;
          Graph.Z[p] = z;
          Graph.Type[p] = E.GraphAnnotationType.SmallDotSolid;
          Graph.Color[p] = PERGB(255, 255, 255, 255);
          Graph.Text[p] = level.toFixed(1);
        });

        // The colors go from 80 to 102 dBA, also on the floor below the surface.
        Pe3do1.PePlot.Option.ManualContourScaleControl = E.ManualScaleControl.MinMax;
        Pe3do1.PePlot.Option.ManualContourMin = 80;
        Pe3do1.PePlot.Option.ManualContourMax = 102;
        Pe3do1.PeColor.ContourColors.clear();
        COLORS.forEach((color, i) => { Pe3do1.PeColor.ContourColors[i] = color; });
        Pe3do1.PeColor.ContourColorBlends = 2;
        Pe3do1.PeColor.ContourColorAlpha = 225;
        Pe3do1.PeColor.ContourColorSet = E.ContourColorSet.ContourColors;
        Pe3do1.PePlot.Option.ShowContour = E.ShowContour.BottomColors;
        Pe3do1.PeLegend.ContourStyle = true;
        Pe3do1.PeLegend.ContourLegendPrecision = E.ContourLegendPrecision.ZeroDecimals;
        Pe3do1.PeLegend.Location = E.LegendLocation.Right;
        Pe3do1.PeLegend.Show = true;

        // The readings stand in the chart.
        Pe3do1.PeAnnotation.Show = true;
        Graph.Show = true;
        Graph.AnnotationTextFixedSize = true;
        Graph.LeftJustificationOutside = true;
        Graph.SymbolObstacles = true;
        Graph.SizeCntl = 1.2;
        Pe3do1.PeFont.GraphAnnotationTextSize = 90;

        // Where the camera and the light stand.
        Pe3do1.PeUserInterface.Scrollbar.ViewingHeight = 26;
        Pe3do1.PeUserInterface.Scrollbar.DegreeOfRotation = 180;
        Pe3do1.PePlot.Option.DxFitControlShape = false;
        Pe3do1.PePlot.Option.DxZoom = 0.3;
        Pe3do1.PePlot.Option.DxZoomMin = -0.2;
        Pe3do1.PePlot.Option.DxZoomMax = 3;
        Pe3do1.PePlot.Option.DxViewportPanFactor = 2;
        Pe3do1.PeGrid.Option.GridAspectY = 0.5;
        Pe3do1.PeFunction.SetLight(0, -9, -3.2, 1);
        Pe3do1.PePlot.Option.LightStrength = 0.35;

        Pe3do1.PeString.MainTitle = 'Hand Held Sound Meter Readings [dBA]';
        Pe3do1.PeString.SubTitle = '';
        Pe3do1.PeString.XAxisLabel = 'Q/N';
        Pe3do1.PeString.YAxisLabel = 'dBA';
        Pe3do1.PeString.ZAxisLabel = 'PC';
        Pe3do1.PeConfigure.RenderEngine = E.RenderEngine.Direct3D;
        Pe3do1.PeColor.BitmapGradientMode = true;
        Pe3do1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
        Pe3do1.PeGrid.Configure.AutoMinMaxPadding = 1;
        Pe3do1.PeGrid.Configure.AutoPadBeyondZeroX = true;
        Pe3do1.PeFont.Fixed = true;
        Pe3do1.PeFont.FontSize = E.FontSize.Medium;
        Pe3do1.PeFont.SizeGlobalCntl = 1.1;
        Pe3do1.PeFont.MainTitle.Font = 'Arial';
        Pe3do1.PeFont.Label.Bold = true;
        Pe3do1.PeConfigure.TextShadows = E.TextShadows.BoldText;
        Pe3do1.PeConfigure.ImageAdjustLeft = 100;
        Pe3do1.PeConfigure.ImageAdjustRight = 100;
        Pe3do1.PeConfigure.ImageAdjustBottom = 100;
        Pe3do1.PeConfigure.PrepareImages = true;
        Pe3do1.PeConfigure.CacheBmp = true;

        // A drag turns the surface, the mouse wheel zooms.
        const { Allow, Menu, Scrollbar } = Pe3do1.PeUserInterface;
        Scrollbar.MouseDraggingX = true;
        Scrollbar.MouseDraggingY = true;
        Scrollbar.MouseWheelZoomFactor = 3.75;
        Scrollbar.MouseWheelZoomSmoothness = 2;
        Scrollbar.ScrollSmoothness = 2;
        Scrollbar.PinchZoomSmoothness = 2;
        Allow.FocalRect = false;
        Menu.ShowWireFrame = E.MenuControl.Hide;

        Pe3do1.PeFunction.Force3dxVerticeRebuild = true;
        Pe3do1.PeFunction.Force3dxAnnotVerticeRebuild = true;
        Pe3do1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
