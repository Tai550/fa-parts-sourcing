// サンプル商品データ
// 出どころ: ~/workspace/robot-parts-business/相場データ_初回_2026-12-18.csv（2026-12-18収集）
// CSVのうち「国内の販売価格（希望・円）」が記録されている実在型番だけを掲載しています。
// 価格はすべて税込の参考価格です。買取価格のみ・海外価格のみの型番は、
// 国内販売価格の根拠がないため商品として掲載していません。
const PRODUCTS = [
  {
    model: "MR-J4-350B",
    maker: "三菱電機",
    item: "サーボアンプ 3.5kW",
    price: 128040,
    condition: "未使用（箱ダメージ・2021年製）",
  },
  {
    model: "MR-J4-200B-ED",
    maker: "三菱電機",
    item: "サーボアンプ 2.0kW",
    price: 132000,
    condition: "未使用",
  },
  {
    model: "MR-J4-70B",
    maker: "三菱電機",
    item: "サーボアンプ 0.75kW",
    price: 77220,
    condition: "未使用",
  },
  {
    model: "MR-J4-40B",
    maker: "三菱電機",
    item: "サーボアンプ 0.4kW",
    price: 57420,
    condition: "未使用",
  },
  {
    model: "FX5U-32MR/ES",
    maker: "三菱電機",
    item: "PLC CPUユニット",
    price: 29040,
    condition: "未使用",
  },
  {
    model: "FX3U-48MT/ES-A",
    maker: "三菱電機",
    item: "PLC基本ユニット",
    price: 48400,
    condition: "要確認（注文後に仕入れ先で状態を確認）",
  },
  {
    model: "KV-8000",
    maker: "キーエンス",
    item: "PLC CPUユニット",
    price: 97350,
    condition: "中古（動作検査済み）",
  },
  {
    model: "KV-7500",
    maker: "キーエンス",
    item: "PLC CPUユニット",
    price: 132000,
    condition: "未使用",
  },
  {
    model: "GT2710-VTBD",
    maker: "三菱電機",
    item: "タッチパネル 10.4型",
    price: 169400,
    condition: "未使用",
  },
  {
    model: "GT2710-VTBA",
    maker: "三菱電機",
    item: "タッチパネル 10.4型",
    price: 164560,
    condition: "未使用",
  },
];
