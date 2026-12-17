import { DecimalPipe, registerLocaleData } from '@angular/common';
import localeJa from '@angular/common/locales/ja';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  IgxDataChartCoreModule,
  IgxDataChartInteractivityModule,
  IgxDataChartScatterCoreModule,
  IgxDataChartScatterModule,
} from 'igniteui-angular-charts';

registerLocaleData(localeJa);

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxDataChartCoreModule, IgxDataChartScatterCoreModule, IgxDataChartScatterModule, IgxDataChartInteractivityModule],
})
export class Home {
  protected readonly data = signal([
    { x: 0, y: 5000 },
    { x: 1, y: 5381.100931 },
    { x: 2, y: 4980.273161 },
    { x: 3, y: 4620.262054 },
    { x: 4, y: 4736.513796 },
    { x: 5, y: 5076.646657 },
    { x: 6, y: 5444.664559 },
    { x: 7, y: 5180.487584 },
    { x: 8, y: 4934.938261 },
    { x: 9, y: 4945.027392 },
    { x: 10, y: 4857.79785 },
  ]);

  // 軸のラベル (number) を 3 桁区切りの文字列にして返す
  protected readonly formatLabel = (item: number): string => new DecimalPipe('ja').transform(item) ?? '';
}
