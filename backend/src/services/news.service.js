import axios from 'axios';
import { aiRespond } from './ai.service.js';

const TOKEN = process.env.NEWS_TOKEN

export async function getTrendingTopics(country) {
  try {
    const res = await axios.get(`https://gnews.io/api/v4/top-headlines?country=${country}&token=${TOKEN}`);
    const articles = res.data.articles.slice(0, 10);

    const summarized = await Promise.all(
      articles.map(async (a, i) => {
        const summary = await aiRespond(`Summarize this news: ${a.title} - ${a.description}`, 'news-summary');
        return { id: i, title: a.title, summary };
      })
    );

    return summarized;
  } catch (err) {
    console.error(err);
    return [];
  }
}
