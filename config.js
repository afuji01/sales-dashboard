// portfolio の設定。AWS（Lambda の Function URL）と連携する場合だけ、API_URL を入れる。
// 空のままなら、sales-data.js の固定データを表示する（これまでと同じ動き）。
//
// 例：API_URL: "https://xxxxxxxxxxxxxxxxxxxxxxxxxxxx.lambda-url.ap-northeast-1.on.aws/"
//
// ⚠️ ここに入れてよいのは、Lambda の URL だけ。
//    Databricks のアクセストークン、AWS のアクセスキーは、絶対に書かない。
window.PORTFOLIO_CONFIG = {
  API_URL: "https://umboau6bavyuv2zc3nmfapb3k40yetym.lambda-url.ap-northeast-1.on.aws/",
};
