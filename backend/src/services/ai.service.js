import { OpenAI } from "openai";




export async function aiRespond(userMessage, topicId) {
  try {

    const client = new OpenAI({
      apiKey: '1',
      baseURL: 'http://localhost:12434/engines/llama.cpp/v1'
    });

    const response = await client.chat.completions.create({
      model: 'ai/gemma3-qat:270M-F16',
      messages: [{ role: 'user', content: `You are in a chat about ${topicId}. Respond helpfully or advice or anything to: ${userMessage}` }]
    })


    
    return response.choices[0].message.content;


  } catch (err) {
    console.error('AI error', err.message);
    return null;
  }
}
