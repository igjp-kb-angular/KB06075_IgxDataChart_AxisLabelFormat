import { DecimalPipe } from '@angular/common';
import { Component, LOCALE_ID } from '@angular/core';

import { DATA } from './sampleData';

import localeJa from '@angular/common/locales/ja';
import { registerLocaleData } from '@angular/common';
registerLocaleData(localeJa);


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  providers: [
    {provide: LOCALE_ID, useValue: 'ja-JP'},
  ]
})
export class AppComponent {
  title = 'kb6075-app1';

  public data1: any[];

  constructor() {
  }

  ngOnInit(): void {
    this.data1 = DATA;
  }

  numericAxisFormatLabel(item) {
    // 3桁区切りで書式化し、返す。
    // ※itemは軸に表示されるラベルが渡されてきます。今回のように数値軸の場合はnumber型です。
    var formattedText = new DecimalPipe("ja").transform(item);
    return formattedText;
  }
}
