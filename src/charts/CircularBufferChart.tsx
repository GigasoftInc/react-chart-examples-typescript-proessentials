import { useEffect, useRef } from 'react';
import { PERGB, Pesgo, type PesgoChart } from 'proessentials-react';

const COLORS = [PERGB(255, 255, 0, 0), PERGB(255, 0, 255, 0), PERGB(255, 255, 255, 0), PERGB(255, 0, 255, 255)];
const POINTS = 2_000_000;
const NEW_POINTS = 1000;

/** Here the values of your source would come in. */
function valueAt(time: number, line: number) {
  return 50 + Math.sin(time * 0.00075) * (line + 1) * 30 + Math.random() * 15;
}

export function CircularBufferChart() {
  const chart = useRef<PesgoChart>(null);

  // Each picture gets 1,000 new points per line. They go to the end of the buffer, and the oldest ones leave it.
  useEffect(() => {
    const x = new Float32Array(NEW_POINTS);
    const y = new Float32Array(COLORS.length * NEW_POINTS);
    let time = POINTS;
    let frame = requestAnimationFrame(function next() {
      frame = requestAnimationFrame(next);
      if (!chart.current) return;
      const { PeData, PeFunction, PeGrid } = chart.current;
      for (let p = 0; p < NEW_POINTS; p++) {
        x[p] = time + p;
        COLORS.forEach((_, line) => { y[line * NEW_POINTS + p] = valueAt(time + p, line); });
      }
      PeData.X.AppendData(x, NEW_POINTS);
      PeData.Y.AppendData(y, NEW_POINTS);
      time += NEW_POINTS;
      PeGrid.Configure.ManualMinX = time - POINTS;
      PeGrid.Configure.ManualMaxX = time;
      // A zoomed part moves along with the values.
      if (PeGrid.Zoom.Mode) {
        PeGrid.Zoom.MinX += NEW_POINTS;
        PeGrid.Zoom.MaxX += NEW_POINTS;
      }
      PeFunction.Force3dxVerticeRebuild = true;
      PeFunction.ReinitializeResetImage();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <Pesgo
      ref={chart}
      style={{ height: 520 }}
      onInit={(Pesgo1, E) => {
        // With circular buffers new values take the place of the oldest ones, nothing else moves in memory.
        Pesgo1.PeData.Subsets = COLORS.length;
        Pesgo1.PeData.Points = POINTS;
        Pesgo1.PeData.CircularBuffers = true;
        Pesgo1.PeData.DuplicateDataX = E.DuplicateData.PointIncrement;
        const x = new Float32Array(POINTS);
        const y = new Float32Array(COLORS.length * POINTS);
        for (let p = 0; p < POINTS; p++) {
          x[p] = p;
          for (let line = 0; line < COLORS.length; line++) y[line * POINTS + p] = valueAt(p, line);
        }
        Pesgo1.PeData.X.CopyFrom(x, 1, POINTS);
        Pesgo1.PeData.Y.CopyFrom(y, COLORS.length, POINTS);
        COLORS.forEach((color, line) => {
          Pesgo1.PeColor.SubsetColors[line] = color;
          Pesgo1.PePlot.SubsetLineTypes[line] = E.LineType.ThinSolid;
          Pesgo1.PeString.SubsetLabels[line] = `Signal ${line + 1}`;
        });

        // The graphics card draws the lines.
        Pesgo1.PeConfigure.RenderEngine = E.RenderEngine.Direct3D;
        Pesgo1.PeData.ComputeShader = true;
        Pesgo1.PeData.StagingBufferX = true;
        Pesgo1.PeData.StagingBufferY = true;
        Pesgo1.PeData.Filter2D3D = true;
        Pesgo1.PeSpecial.AutoImageReset = false;

        Pesgo1.PeGrid.Configure.ManualScaleControlX = E.ManualScaleControl.MinMax;
        Pesgo1.PeGrid.Configure.ManualMinX = 0;
        Pesgo1.PeGrid.Configure.ManualMaxX = POINTS;
        Pesgo1.PeGrid.Configure.ManualScaleControlY = E.ManualScaleControl.MinMax;
        Pesgo1.PeGrid.Configure.ManualMinY = -110;
        Pesgo1.PeGrid.Configure.ManualMaxY = 220;

        Pesgo1.PePlot.Method = E.SGraphPlottingMethod.Line;
        Pesgo1.PePlot.DataShadows = E.DataShadows.None;
        Pesgo1.PeString.MainTitle = '4 x 2 Million Points, Real-Time Circular Buffer';
        Pesgo1.PeString.SubTitle = '';
        Pesgo1.PeColor.BitmapGradientMode = false;
        Pesgo1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
        Pesgo1.PeLegend.SimpleLine = true;
        Pesgo1.PeFont.Fixed = true;
        Pesgo1.PeFont.SizeGlobalCntl = 1.4;
        Pesgo1.PeFont.FontSize = E.FontSize.Small;
        Pesgo1.PeFont.MainTitle.Bold = true;
        Pesgo1.PeFont.Label.Bold = true;
        Pesgo1.PeConfigure.TextShadows = E.TextShadows.BoldText;
        Pesgo1.PeConfigure.ImageAdjustLeft = 50;
        Pesgo1.PeConfigure.PrepareImages = true;
        Pesgo1.PeConfigure.CacheBmp = true;

        // The mouse wheel zooms, also while the values move.
        Pesgo1.PeUserInterface.Scrollbar.MouseWheelFunction = E.MouseWheelFunction.HorizontalZoom;
        Pesgo1.PeUserInterface.Scrollbar.ScrollingHorzZoom = true;
        Pesgo1.PeUserInterface.Allow.FocalRect = false;
        Pesgo1.PeUserInterface.Allow.Customization = false;

        Pesgo1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
