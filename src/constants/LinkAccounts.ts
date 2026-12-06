import { UrlConst } from './Const'

export type LinkId =
  | 'github'
  | 'twitter'
  | 'bluesky'
  | 'devNull'
  | 'mixi2'
  | 'facebook'
  | 'instagram'
  | 'youtrust'
  | 'linkedin'
  | 'qiita'
  | 'zenn'
  | 'hatena'
  | 'ameba'
  | 'sizu'
  | 'atcoder'
  | 'codeforces'
  | 'yukicoder'
  | 'toki'
  | 'csacademy'

export type LinkAccount = {
  readonly href: string,
  readonly name: string,
  // 表示名（screen name）。未確認のものは省略
  readonly displayName?: string,
  // ハンドル名（アカウントIDでないものは省略）
  readonly handle?: string,
  // そのサービスでの用途
  readonly purpose?: string,
}

// SNSアカウントの情報を1か所に集める。並び順や表示の仕方はここでは決めない（各ページが決める）
export const LINK_ACCOUNTS: Readonly<Record<LinkId, LinkAccount>> = {
  github: { href: UrlConst.GITHUB, name: 'GitHub', displayName: 'taishi', handle: 'ningenMe', purpose: '開発' },
  twitter: { href: UrlConst.TWITTER, name: 'Twitter', displayName: 'taishi', handle: '@ningenMe', purpose: 'メイン。共有など雑多' },
  bluesky: { href: UrlConst.BLUESKY, name: 'Bluesky', displayName: 'taishi', handle: '@ningenme.bsky.social', purpose: '日常。リアルタイム呟き。' },
  devNull: { href: UrlConst.DEV_NULL, name: 'dev-null.sh', displayName: 'taishi', handle: '@ningenMe', purpose: '技術発信' },
  mixi2: { href: UrlConst.MIXI2, name: 'mixi2', displayName: 'taishi', handle: '@ningenMe', purpose: '日常。料理。' },
  facebook: { href: UrlConst.FACEBOOK, name: 'Facebook', displayName: 'Furuta Taishi', handle: 'taishi.furuta.0511', purpose: '写真・日常' },
  instagram: { href: UrlConst.INSTAGRAM, name: 'Instagram', displayName: 'taishi.furuta', handle: 'taishi.furuta', purpose: '写真・日常' },
  youtrust: { href: UrlConst.YOUTRUST, name: 'YOUTRUST', displayName: 'Furuta Taishi', purpose: '技術発信・キャリア交流' },
  linkedin: { href: UrlConst.LINKEDIN, name: 'LinkedIn', displayName: 'Taishi Furuta', purpose: 'キャリア交流' },
  qiita: { href: UrlConst.QIITA, name: 'Qiita', displayName: 'Taishi Furuta', handle: 'ningenMe', purpose: '技術記事' },
  zenn: { href: UrlConst.ZENN, name: 'Zenn', displayName: 'ningenme', handle: 'ningenme', purpose: '技術記事' },
  hatena: { href: UrlConst.HATENA, name: 'はてなブログ', handle: 'ningenme.hatenablog.com', purpose: 'エンジニアリング全般' },
  ameba: { href: UrlConst.AMEBA, name: 'Ameba', displayName: 'taishi', handle: 'ningenme', purpose: 'コンテンツの感想とか' },
  sizu: { href: UrlConst.SIZU, name: 'しずかなインターネット', handle: 'ningenme', purpose: '私生活とか思いとか' },
  atcoder: { href: UrlConst.ATCODER, name: 'AtCoder', displayName: 'ningenMe', handle: 'ningenMe', purpose: '競技プログラミング' },
  codeforces: { href: UrlConst.CODEFORCES, name: 'Codeforces', displayName: 'ningenMe', handle: 'ningenMe', purpose: '競技プログラミング' },
  yukicoder: { href: UrlConst.YUKICODER, name: 'yukicoder', displayName: 'ningenMe', purpose: '競技プログラミング' },
  toki: { href: UrlConst.TOKI, name: 'TOKI', displayName: 'ningenMe', handle: 'ningenMe', purpose: '競技プログラミング' },
  csacademy: { href: UrlConst.CSACADEMY, name: 'CS Academy', displayName: 'ningenMe', handle: 'ningenMe', purpose: '競技プログラミング' },
}
