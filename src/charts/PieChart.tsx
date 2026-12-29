import { PERGB, Pepco } from 'proessentials-react';

const FRUITS = ['Apples', 'Oranges', 'Pears', 'Plums', 'Peaches'];
const STATES = [
  { name: 'Texas', color: PERGB(255, 213, 0, 69) },
  { name: 'Oklahoma', color: PERGB(255, 63, 200, 0) },
  { name: 'Kansas', color: PERGB(255, 212, 168, 0) },
  { name: 'New Mexico', color: PERGB(255, 169, 0, 153) },
  { name: 'Colorado', color: PERGB(255, 0, 206, 210) },
  { name: 'Wyoming', color: PERGB(255, 0, 0, 192) },
  { name: 'Utah', color: PERGB(255, 219, 20, 80) },
  { name: 'Arizona', color: PERGB(255, 40, 219, 80) },
  { name: 'Nebraska', color: PERGB(255, 219, 198, 80) },
  { name: 'South Dakota', color: PERGB(255, 0, 168, 168) },
  { name: 'North Dakota', color: PERGB(255, 132, 132, 132) },
  { name: 'Iowa', color: PERGB(255, 0, 0, 0) },
];

export function PieChart() {
  return (
    <Pepco
      style={{ height: 520 }}
      onInit={(Pepco1, E) => {
        // One pie for each fruit, the scroll bar goes from one to the next.
        Pepco1.PeData.Subsets = FRUITS.length;
        Pepco1.PeData.Points = STATES.length;
        FRUITS.forEach((fruit, s) => {
          for (let p = 0; p < STATES.length; p++) Pepco1.PeData.X[s][p] = Math.random() * 5 + Math.random();
          Pepco1.PeString.SubsetLabels[s] = fruit;
        });
        STATES.forEach((state, p) => {
          Pepco1.PeString.PointLabels[p] = state.name;
          Pepco1.PeColor.SubsetColors[p] = state.color;
        });
        Pepco1.PeData.Precision = E.DataPrecision.OneDecimal;

        // Slices below four percent become one slice. A double click on a label pulls its slice out.
        Pepco1.PePlot.GroupingPercent = E.GroupingPercent.FourPercent;
        Pepco1.PeUserInterface.AutoExplode = E.AutoExplode.AllSubsets;
        Pepco1.PePlot.DataShadows = E.DataShadows.ThreeDimensional;
        Pepco1.PePlot.Show3DShadow = true;

        Pepco1.PeString.MainTitle = 'Produce by State';
        Pepco1.PeString.SubTitle = '';

        Pepco1.PeColor.BitmapGradientMode = true;
        Pepco1.PeColor.QuickStyle = E.QuickStyle.DarkNoBorder;
        Pepco1.PeFont.Fixed = true;
        Pepco1.PeFont.FontSize = E.FontSize.Large;
        Pepco1.PeFont.MainTitle.Bold = true;
        Pepco1.PeFont.Label.Bold = true;
        Pepco1.PeConfigure.TextShadows = E.TextShadows.BoldText;
        Pepco1.PeConfigure.PrepareImages = true;
        Pepco1.PeConfigure.CacheBmp = true;
        Pepco1.PeUserInterface.Allow.FocalRect = false;
        Pepco1.PeUserInterface.Allow.Customization = false;

        Pepco1.PeFunction.ReinitializeResetImage();
      }}
    />
  );
}
