# IgxDataChart 数値軸の表示ラベルを3桁ごとのカンマで区切りで表示する方法

IgxDataChart の数値軸の表示ラベルを、3 桁ごとにカンマで区切って表示するサンプルです。
軸の `formatLabel` に関数を指定すると、軸のラベル (数値軸では number 型) が引数で渡されるので、書式化した文字列を戻り値で返せます。このサンプルでは `DecimalPipe` で書式化しています。

詳しい解説は、KB 記事「[IgxDataChart 数値軸の表示ラベルを3桁ごとのカンマで区切りで表示する方法](https://kb.jp.infragistics.com/?p=6075)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): Y 軸 (`igx-numeric-y-axis`) の `formatLabel` に、書式化の関数を指定しています。
- [src/app/home/home.ts](src/app/home/home.ts): `formatLabel` に渡す関数です。ラベルの値を `DecimalPipe` で 3 桁区切りの文字列にして返します。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
