import { PERGB, Pepso } from 'proessentials-react';

const SIGNALS = [
  { name: 'Signal #1', color: PERGB(255, 213, 0, 69) },
  { name: 'Signal #2', color: PERGB(255, 63, 200, 0) },
];
const POINTS = 40;

export function SmithChart() {
  return (
    <Pepso
      style={{ height: 520 }}
      onInit={(Pepso1, E) => {
        Pepso1.PeData.Subsets = SIGNALS.length;
        Pepso1.PeData.Points = POINTS;
        // X is the resistance, Y the reactance, both relative to the impedance of the line.
        for (let p = 0; p < POINTS; p++) {
          Pepso1.PeData.X[0][p] = p * 0.1;
          Pepso1.PeData.Y[0][p] = 0.2 * Math.sin(p * 0.54);
          Pepso1.PeData.X[1][p] = p * 0.5;
          Pepso1.PeData.Y[1][p] = 0.5 * Math.sin(p * 0.44);
        }
        SIGNALS.forEach((signal, s) => {
          Pepso1.PeString.SubsetLabels[s] = signal.name;
          Pepso1.PeColor.SubsetColors[s] = signal.color;
          Pepso1.PeLegend.SubsetLineTypes[s] = E.LineType.MediumSolid;
          Pepso1.PeLegend.SubsetPointTypes[s] = E.PointType.DotSolid;
        });
        // A 0 is a value here, not a gap.
        Pepso1.PeData.NullDataValueX = -99999;
        Pepso1.PeData.NullDataValue = -99999;

        // The polar chart with the grid of a Smith chart.
        Pepso1.PePlot.SmithChart = E.SmithChart.Smith;
        Pepso1.PePlot.Method = E.PSGraphPlottingMethod.PointsPlusLine;
        Pepso1.PePlot.PointSize = E.PointSize.Small;
        Pepso1.PePlot.DataShadows = E.DataShadows.Shadows;
        Pepso1.PePlot.Option.LineShadows = true;
        Pepso1.PeColor.PointBorderColor = PERGB(100, 0, 0, 0);

        Pepso1.PeString.MainTitle = 'Smith Chart';
        Pepso1.PeString.SubTitle = '';

        Pepso1.PeColor.BitmapGradientMode = true;
        Pepso1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
        Pepso1.PeLegend.Style = E.SimpleLegendStyle.OneLine;
        Pepso1.PeLegend.SimplePoint = true;
        Pepso1.PeFont.Fixed = true;
        Pepso1.PeFont.SizeLegendCntl = 0.9;
        Pepso1.PeFont.SizeGridNumberCntl = 1.2;
        Pepso1.PeFont.MainTitle.Bold = true;
        Pepso1.PeFont.Label.Bold = true;
        Pepso1.PeConfigure.TextShadows = E.TextShadows.BoldText;
        Pepso1.PeConfigure.ImageAdjustLeft = 100;
        Pepso1.PeConfigure.ImageAdjustRight = 100;
        Pepso1.PeConfigure.ImageAdjustBottom = 100;
        Pepso1.PeConfigure.PrepareImages = true;
        Pepso1.PeConfigure.CacheBmp = true;

        // A drag with the mouse zooms.
        Pepso1.PeUserInterface.Allow.Zooming = E.AllowZooming.HorzAndVert;
        Pepso1.PeUserInterface.Allow.ZoomStyle = E.ZoomStyle.Ro2Not;
        Pepso1.PeUserInterface.Allow.FocalRect = false;
        Pepso1.PeUserInterface.Allow.Customization = false;

        Pepso1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
