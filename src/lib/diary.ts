import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'diary'>;

// どのページでも公開済み記事だけを同じ順序で使う。同日投稿はファイル名順。
export async function posts() {
  const list = await getCollection('diary', ({ data }) => !data.draft);
  return list.sort((a, b) =>
    b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id, 'ja')
  );
}

// GitHub Pages の /リポジトリ名/ を含め、内部リンクの起点を一元化。
export function href(path = '') {
  return import.meta.env.BASE_URL.replace(/\/+$/, '') + '/' + path.replace(/^\/+/, '');
}

export const postLink = (id: string) => href('diary/' + encodeURIComponent(id) + '/');

// タグ表示は原文のまま。区切り記号・空白などを含むタグも単一のパスにする。
export function tagSlug(tag: string) {
  return Array.from(tag).map(c =>
    /[\p{L}\p{N}\p{M}-]/u.test(c) ? c : '_' + c.codePointAt(0)!.toString(16) + '_'
  ).join('');
}
export const tagLink = (tag: string) => href('tags/' + encodeURIComponent(tagSlug(tag)) + '/');

export function tagsOf(list: Post[]) {
  return [...new Set(list.flatMap(p => p.data.tags))];
}

export function excerpt(post: Post) {
  if (post.data.description) return post.data.description;
  // MDX の import 文や式を、読み手向けのプレビューに流さない。
  if (post.filePath?.endsWith('.mdx')) return '';
  const first = (post.body || '').trim().split(/\r?\n\s*\r?\n/)[0];
  const plain = first.replace(/!?\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/<[^>]*>|^[#>\s]+|[*_`]/g, '').replace(/\s+/g, ' ').trim();
  return plain.length > 70 ? plain.slice(0, 70) + '…' : plain;
}

export function japaneseDate(iso: string, short = false) {
  const [y, m, d] = iso.split('-');
  return short ? Number(m) + '月' + Number(d) + '日' : y + '年' + Number(m) + '月' + Number(d) + '日';
}
