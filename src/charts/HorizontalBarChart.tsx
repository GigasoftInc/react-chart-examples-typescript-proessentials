import { PERGB, Pego } from 'proessentials-react';

const STATES = [
  { name: 'Texas', color: PERGB(255, 213, 0, 69) },
  { name: 'Florida', color: PERGB(255, 63, 200, 0) },
  { name: 'Washington', color: PERGB(255, 212, 168, 0) },
  { name: 'California', color: PERGB(255, 169, 0, 153) },
];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const HIDDEN = 'Washington';

export function HorizontalBarChart() {
  return (
    <Pego
      style={{ height: 520 }}
      onInit={(Pego1, E) => {
        const { Table } = Pego1.PeAnnotation;
        const { LargeSquare, LargeSquareSolid } = E.LegendAnnotationType;

        Pego1.PeData.Subsets = STATES.length;
        Pego1.PeData.Points = MONTHS.length;
        STATES.forEach((state, s) => {
          for (let p = 0; p < MONTHS.length; p++) {
            Pego1.PeData.Y[s][p] = 702 + (p + 1) * 50 - s * 140 + Math.random() * 250;
          }
          Pego1.PeString.SubsetLabels[s] = state.name;
          Pego1.PeColor.SubsetColors[s] = state.color;
          Pego1.PeData.SubsetsToShow[s] = state.name === HIDDEN ? 0 : 1;
        });
        MONTHS.forEach((month, p) => { Pego1.PeString.PointLabels[p] = month; });

        Pego1.PePlot.Allow.StackedData = true;
        Pego1.PePlot.Method = E.GraphPlottingMethod.HorizontalStackedBar;
        Pego1.PePlot.Option.BarGlassEffect = true;
        Pego1.PePlot.Option.GradientBars = 8;
        Pego1.PePlot.DataShadows = E.DataShadows.ThreeDimensional;

        Pego1.PeString.MainTitle = 'Units Sold per Month';
        Pego1.PeString.SubTitle = '';
        Pego1.PeString.XAxisLabel = 'Month';
        Pego1.PeString.YAxisLabel = ' ';

        Pego1.PeColor.BitmapGradientMode = true;
        Pego1.PeColor.QuickStyle = E.QuickStyle.DarkLine;
        Pego1.PeGrid.Style = E.GridStyle.Dot;
        Pego1.PeColor.PointBorderColor = PERGB(100, 0, 0, 0);
        Pego1.PePlot.Option.LineSymbolThickness = 3;
        Pego1.PeLegend.SimplePoint = true;
        Pego1.PeLegend.SimpleLine = true;
        Pego1.PeLegend.Style = E.LegendStyle.OneLine;
        Pego1.PeFont.Fixed = true;
        Pego1.PeFont.FontSize = E.FontSize.Large;
        Pego1.PeFont.MainTitle.Bold = true;
        Pego1.PeFont.Label.Bold = true;
        Pego1.PeConfigure.TextShadows = E.TextShadows.BoldText;
        Pego1.PeConfigure.ImageAdjustLeft = 20;
        Pego1.PeConfigure.ImageAdjustRight = 20;
        Pego1.PeConfigure.PrepareImages = true;

        // A small table in the chart, the user can drag it. Its squares are clickable.
        Table.Rows = STATES.length + 1;
        Table.Columns = 2;
        const white = PERGB(255, 255, 255, 255);
        Table.Text[0][0] = 'State';
        Table.Text[0][1] = 'Visible?';
        Table.Color[0][0] = white;
        Table.Color[0][1] = white;
        STATES.forEach((state, s) => {
          Table.Text[s + 1][0] = state.name;
          Table.Color[s + 1][0] = white;
          Table.Type[s + 1][1] = state.name === HIDDEN ? LargeSquare : LargeSquareSolid;
          Table.Color[s + 1][1] = PERGB(255, 255, 0, 0);
          Table.HotSpot[s + 1][1] = true;
        });
        Table.Location = E.GraphTALocation.InsideTopRight;
        Table.Moveable = E.TAMoveable.Full;
        Table.BackColor = PERGB(129, 0, 0, 0);
        Table.Border = E.TABorder.Inset;
        Table.TextSize = 85;
        Table.Show = true;

        // A click on a square hides the bars of a state or shows them again.
        Pego1.PeTableAnnotation.add((_, event) => {
          const row = Number(event.row), column = Number(event.column);
          if (row < 1 || column !== 1) return;
          const show = Table.Type[row][column] === LargeSquare;
          Table.Type[row][column] = show ? LargeSquareSolid : LargeSquare;
          Pego1.PeData.SubsetsToShow[row - 1] = show ? 1 : 0;
          Pego1.PeFunction.ReinitializeResetImage();
        });

        // The tooltip shows the value, a drag with the mouse zooms. The middle mouse button moves the zoomed chart.
        Pego1.PeData.Precision = E.DataPrecision.OneDecimal;
        Pego1.PeUserInterface.Cursor.PromptTracking = true;
        Pego1.PeUserInterface.Allow.Zooming = E.AllowZooming.HorzAndVert;
        Pego1.PeUserInterface.Allow.ZoomStyle = E.ZoomStyle.Ro2Not;
        Pego1.PeUserInterface.Scrollbar.MouseDraggingX = true;
        Pego1.PeUserInterface.Scrollbar.MouseDraggingY = true;
        Pego1.PeUserInterface.Allow.FocalRect = false;
        Pego1.PeUserInterface.Allow.Customization = false;

        Pego1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
