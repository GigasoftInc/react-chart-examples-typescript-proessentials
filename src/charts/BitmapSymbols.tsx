import { PERGB, Pesgo } from 'proessentials-react';

/** The pictures of the chart engine. It is there as soon as a chart exists. */
declare const PeImages: { loadNamed(name: string, url: string): Promise<unknown> };

/** Mask paints the shape of the picture in the color of the group, Tint keeps its light and shadow. */
const GROUPS = [
  { name: 'Antenna', file: 'antenna.png', colorize: 'Mask', size: 2, color: PERGB(255, 240, 50, 105) },
  { name: 'Ball', file: 'ball.png', colorize: 'Tint', size: 1.6, color: PERGB(255, 63, 200, 0) },
  { name: 'Dish', file: 'dish.png', colorize: 'Mask', size: 2, color: PERGB(255, 212, 168, 0) },
  { name: 'Star', file: 'star.png', colorize: 'Mask', size: 1.6, color: PERGB(255, 215, 80, 200) },
] as const;
const POINTS = 40;
/** A point type of 10001 means the first bitmap, 10002 the second one. */
const FIRST_BITMAP = 10001;

export function BitmapSymbols() {
  return (
    <Pesgo
      style={{ height: 520 }}
      onInit={(Pesgo1, E) => {
        Pesgo1.PeData.Subsets = GROUPS.length;
        Pesgo1.PeData.Points = POINTS;
        GROUPS.forEach((group, s) => {
          const shift = Math.random() * 80;
          for (let p = 0; p < POINTS; p++) {
            Pesgo1.PeData.X[s][p] = (p + 1) * 300;
            Pesgo1.PeData.Y[s][p] = 3 * p + Math.random() * 150 + Math.sin((shift + p) * 0.09) * 700 - s * 140;
          }
          Pesgo1.PeString.SubsetLabels[s] = group.name;
          Pesgo1.PeColor.SubsetColors[s] = group.color;

          const { Bitmaps } = Pesgo1.PePlot;
          Bitmaps.WorkingBitmap = s;
          Bitmaps.Filename = group.file;
          Bitmaps.ColorizeMode = E.ResourceBitmapColorizeMode[group.colorize];
          Bitmaps.Style = E.ResourceBitmapStyle.SmallCentered;
          Pesgo1.PePlot.SubsetPointTypes[s] = FIRST_BITMAP + s;
          Pesgo1.PePlot.Option.SubsetPointSizes[s] = group.size;
        });
        Pesgo1.PePlot.Method = E.SGraphPlottingMethod.Point;

        Pesgo1.PeString.MainTitle = 'Your Own Pictures as Symbols';
        Pesgo1.PeString.SubTitle = '';
        Pesgo1.PeString.XAxisLabel = 'Duration';
        Pesgo1.PeString.YAxisLabel = 'Performance';
        Pesgo1.PeColor.BitmapGradientMode = true;
        Pesgo1.PeColor.QuickStyle = E.QuickStyle.DarkLine;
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

        // The tooltip shows X and Y, a drag with the mouse zooms. The middle mouse button moves the zoomed chart.
        Pesgo1.PeData.Precision = E.DataPrecision.OneDecimal;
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

        // The pictures have to be there before the chart draws.
        Promise.all(GROUPS.map(({ file }) => PeImages.loadNamed(file, `./symbols/${file}`)))
          .then(() => Pesgo1.PeFunction.ReinitializeResetImage());
      }}
    />
  );
}
