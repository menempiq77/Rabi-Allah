import { useSyncExternalStore } from 'react'
import { useSearchParams } from 'react-router-dom'
import { localePath, pagePaths } from './site'

const subscribeToSearch = () => () => {}
const prerenderedCategory = () => null

export const articleTopics = [
  {
    id: 'news',
    categories: ['Islamic News & Reflections'],
    slugs: ['china-wants-taiwan-america-cant-let-go', 'hurricane-milton-islamic-reflection'],
  },
  { id: 'psychology', categories: ['Islamic Psychology'] },
  {
    id: 'quran',
    categories: ['Tafsir & Qur’an Studies', 'Living the Qur’an', 'Aqidah & Proofs of Islam'],
    slugs: ['seeking-refuge-with-allah', 'the-power-of-dua', 'the-dangers-of-ramadan'],
  },
  {
    id: 'character',
    categories: ['Islamic Ethics'],
    slugs: ['wife-responsibilities-in-islam', 'husband-responsibilities-in-islam', 'time-a-precious-asset-of-life', 'responsibilities-of-a-ruler-in-islam'],
  },
  {
    id: 'stories',
    categories: ['Islamic History'],
    slugs: ['mercy-of-the-prophet-in-the-mosque'],
  },
]

export function matchesArticleTopic(article, topic) {
  return topic.categories.includes(article.category) || Boolean(topic.slugs?.includes(article.slug))
}

export function articleTopicPath(lang, topicId) {
  const path = localePath(lang, pagePaths.articles)
  return topicId ? `${path}?category=${topicId}` : path
}

export function useArticleCategory() {
  const [searchParams] = useSearchParams()
  // GitHub Pages serves the same prerendered archive HTML for every query.
  const category = useSyncExternalStore(subscribeToSearch, () => searchParams.get('category'), prerenderedCategory)
  return articleTopics.some(({ id }) => id === category) ? category : null
}
