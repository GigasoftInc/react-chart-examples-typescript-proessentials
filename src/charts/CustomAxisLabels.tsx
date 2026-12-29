import { PERGB, Pesgo } from 'proessentials-react';

const BLUE = PERGB(255, 0, 200, 255);
const ORANGE = PERGB(255, 255, 160, 0);
const POINTS = 200;

/** The words for the upper axis, each at its value. */
const WORDS = [
  { value: 200, text: 'Low Value' },
  { value: 500, text: 'Medium Value' },
  { value: 800, text: 'High Value' },
];

export function CustomAxisLabels() {
  return (
    <Pesgo
      style={{ height: 520 }}
      onInit={(Pesgo1, E) => {
        Pesgo1.PeData.Subsets = 2;
        Pesgo1.PeData.Points = POINTS;
        for (let p = 0; p < POINTS; p++) {
          Pesgo1.PeData.X[0][p] = Pesgo1.PeData.X[1][p] = p + 1;
          Pesgo1.PeData.Y[0][p] = 750 + Math.sin(p * 0.05) * 480 + Math.sin(p * 0.13) * 180;
          Pesgo1.PeData.Y[1][p] = Math.sin(p * 0.04 + 1) * 300 + Math.sin(p * 0.11 + 0.5) * 100;
        }
        Pesgo1.PeString.SubsetLabels[0] = 'Words';
        Pesgo1.PeString.SubsetLabels[1] = 'Formatted numbers';
        Pesgo1.PeColor.SubsetColors[0] = BLUE;
        Pesgo1.PeColor.SubsetColors[1] = ORANGE;
        Pesgo1.PePlot.Method = E.SGraphPlottingMethod.PointsPlusSpline;

        // Two axes, one above the other.
        Pesgo1.PeGrid.MultiAxesSubsets[0] = 1;
        Pesgo1.PeGrid.MultiAxesSubsets[1] = 1;
        Pesgo1.PeGrid.Option.MultiAxisStyle = E.MultiAxisStyle.SeparateAxes;
        Pesgo1.PeGrid.Option.MultiAxesSeparators = E.MultiAxesSeparators.Medium;
        Pesgo1.PeUserInterface.Allow.MultiAxesSizing = true;

        // First way, words at fixed values: the axis itself is empty, and lines with a text take its place.
        const { Line } = Pesgo1.PeAnnotation;
        Pesgo1.PeGrid.WorkingAxis = 0;
        Pesgo1.PeGrid.Option.ShowYAxis = E.ShowAxis.Empty;
        Pesgo1.PeGrid.Configure.ManualScaleControlY = E.ManualScaleControl.MinMax;
        Pesgo1.PeGrid.Configure.ManualMinY = 0;
        Pesgo1.PeGrid.Configure.ManualMaxY = 1500;
        Pesgo1.PeColor.YAxis = BLUE;
        WORDS.forEach(({ value, text }, i) => {
          Line.YAxis[i] = value;
          Line.YAxisAxis[i] = 0;
          Line.YAxisType[i] = E.LineAnnotationType.GridLine;
          Line.YAxisText[i] = `|L${text}`; // L: outside on the left
        });
        Line.LeftMargin = 'Medium Value '; // room for the longest word
        Line.YAxisShow = true;
        Pesgo1.PeAnnotation.Show = true;
        Pesgo1.PeFont.LineAnnotationTextSize = 100;

        // Second way, a function for each number: the chart asks for the text of every grid line.
        Pesgo1.PeGrid.WorkingAxis = 1;
        Pesgo1.PeGrid.Option.CustomGridNumbersY = true;
        Pesgo1.PeColor.YAxis = ORANGE;
        Pesgo1.PeString.YAxisLabel = 'Level';
        Pesgo1.PeGrid.WorkingAxis = 0;
        Pesgo1.PeCustomGridNumber.add((_, event) => {
          const value = Math.round(Number(event.value));
          if (event.axisType === 0 && event.axisIndex === 1) event.text = value > 0 ? `+ ${value} dB` : `${value} dB`;
        });

        Pesgo1.PeString.MainTitle = 'Custom Y-Axis Labels';
        Pesgo1.PeString.SubTitle = '';
        Pesgo1.PeString.XAxisLabel = 'Time';
        Pesgo1.PeColor.BitmapGradientMode = true;
        Pesgo1.PeColor.QuickStyle = E.QuickStyle.DarkInset;
        Pesgo1.PeConfigure.BorderTypes = E.TABorder.DropShadow;
        Pesgo1.PeGrid.InFront = true;
        Pesgo1.PeGrid.Style = E.GridStyle.Dot;
        Pesgo1.PeFont.Fixed = true;
        Pesgo1.PeFont.FontSize = E.FontSize.Large;
        Pesgo1.PeFont.MainTitle.Bold = true;
        Pesgo1.PeConfigure.ImageAdjustLeft = 25;
        Pesgo1.PeConfigure.ImageAdjustRight = 25;
        Pesgo1.PeConfigure.PrepareImages = true;

        // The tooltip shows X and Y, a drag with the mouse zooms. The middle mouse button moves the zoomed chart.
        const { Allow, Cursor, Scrollbar } = Pesgo1.PeUserInterface;
        Cursor.PromptTracking = true;
        Cursor.PromptStyle = E.CursorPromptStyle.XYValues;
        Cursor.PromptLocation = E.CursorPromptLocation.ToolTip;
        Allow.Zooming = E.AllowZooming.HorzAndVert;
        Allow.ZoomStyle = E.ZoomStyle.Ro2Not;
        Allow.FocalRect = false;
        Allow.Customization = false;
        Scrollbar.ScrollingHorzZoom = true;
        Scrollbar.MouseDraggingX = true;
        Scrollbar.MouseDraggingY = true;

        Pesgo1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
