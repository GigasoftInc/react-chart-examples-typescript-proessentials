import { useEffect, useRef } from 'react';
import { PERGB, Pesgo, type PesgoChart } from 'proessentials-react';

const POINTS = 100_000;
const PERIOD = 10_000;
const STEP = 100;

/** Four signals. They repeat, so a part that begins further right looks like time that goes on. */
const SIGNALS = [
  { color: PERGB(255, 255, 0, 0), at: (t: number) => 10 + 10 * Math.sin(0.002 * Math.PI * t) },
  { color: PERGB(255, 0, 255, 0), at: (t: number) => 38 + 15 * Math.cos(0.0004 * Math.PI * t) },
  { color: PERGB(255, 0, 255, 255), at: (t: number) => 70 + 12 * Math.sin(0.004 * Math.PI * t) * Math.cos(0.002 * Math.PI * t) },
  { color: PERGB(255, 255, 255, 0), at: (t: number) => 95 + 10 * Math.sin(0.0032 * Math.PI * t) * Math.sin(0.001 * Math.PI * t) },
].map(({ color, at }) => ({ color, values: Float32Array.from({ length: POINTS + PERIOD }, (_, t) => at(t)) }));

export function LiveChart() {
  const chart = useRef<PesgoChart>(null);

  // New values for all 400,000 points each time the screen draws.
  useEffect(() => {
    let start = 0;
    let frame = requestAnimationFrame(function next() {
      if (chart.current) {
        start = (start + STEP) % PERIOD;
        show(chart.current, start);
      }
      frame = requestAnimationFrame(next);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <Pesgo
      ref={chart}
      style={{ height: 520 }}
      onInit={(Pesgo1, E) => {
        // The graphics card draws the lines.
        Pesgo1.PeConfigure.RenderEngine = E.RenderEngine.Direct3D;
        Pesgo1.PeData.ComputeShader = true;
        Pesgo1.PeData.StagingBufferX = true;
        Pesgo1.PeData.StagingBufferY = true;
        Pesgo1.PeData.Filter2D3D = true;
        Pesgo1.PeConfigure.Composite2D3D = E.Composite2D3D.Background;
        Pesgo1.PeSpecial.AutoImageReset = false;

        // One list of X values for all signals.
        Pesgo1.PeData.Subsets = SIGNALS.length;
        Pesgo1.PeData.Points = POINTS;
        Pesgo1.PeData.DuplicateDataX = E.DuplicateData.PointIncrement;
        Pesgo1.PeData.X.CopyFrom(Float32Array.from({ length: POINTS }, (_, p) => p), 1, POINTS);
        SIGNALS.forEach(({ color }, s) => {
          Pesgo1.PeColor.SubsetColors[s] = color;
          Pesgo1.PePlot.SubsetLineTypes[s] = E.LineType.ThinSolid;
        });

        // Fixed axes, so the chart stands still while the values move.
        Pesgo1.PeGrid.Configure.ManualScaleControlX = E.ManualScaleControl.MinMax;
        Pesgo1.PeGrid.Configure.ManualMinX = 0;
        Pesgo1.PeGrid.Configure.ManualMaxX = POINTS;
        Pesgo1.PeGrid.Configure.ManualScaleControlY = E.ManualScaleControl.MinMax;
        Pesgo1.PeGrid.Configure.ManualMinY = 0;
        Pesgo1.PeGrid.Configure.ManualMaxY = 110;

        Pesgo1.PePlot.Method = E.SGraphPlottingMethod.Line;
        Pesgo1.PePlot.DataShadows = E.DataShadows.None;
        Pesgo1.PeString.MainTitle = '400K New Points per Update';
        Pesgo1.PeString.SubTitle = '';
        Pesgo1.PeString.YAxisLabel = 'Signal';
        Pesgo1.PeLegend.Show = false;
        Pesgo1.PeColor.BitmapGradientMode = false;
        Pesgo1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
        Pesgo1.PeFont.Fixed = true;
        Pesgo1.PeConfigure.ImageAdjustLeft = 100;
        Pesgo1.PeConfigure.PrepareImages = true;
        Pesgo1.PeConfigure.CacheBmp = true;

        // The mouse wheel zooms, also while the values move.
        Pesgo1.PeUserInterface.Scrollbar.MouseWheelFunction = E.MouseWheelFunction.HorizontalZoom;
        Pesgo1.PeUserInterface.Scrollbar.ScrollingHorzZoom = true;
        Pesgo1.PePlot.ZoomWindow.Show = true;
        Pesgo1.PeUserInterface.Allow.FocalRect = false;
        Pesgo1.PeUserInterface.Allow.Customization = false;

        show(Pesgo1, 0);
      }}
    />
  );
}

function show(Pesgo1: PesgoChart, start: number) {
  SIGNALS.forEach(({ values }, s) => {
    Pesgo1.PeData.Y.fastCopyFrom(values.subarray(start, start + POINTS), s);
  });
  Pesgo1.PeFunction.Force3dxVerticeRebuild = true;
  Pesgo1.PeFunction.ReinitializeResetImage();
  Pesgo1.PeData.ReuseDataX = true; // the X values stay as they are
}
