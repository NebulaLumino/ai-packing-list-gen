import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { destination, weather, activities, tripLength, luggage } = await req.json();
    const prompt = `You are a professional travel packing consultant. Create a comprehensive, organized packing list.

Trip Details:
- Destination: ${destination}
- Weather/Season: ${weather}
- Activities: ${activities}
- Trip Length: ${tripLength} days
- Luggage Type: ${luggage}

Please provide:
1. Essentials Checklist (documents, money, electronics, medications)
2. Clothing by category (tops, bottoms, underwear, sleepwear, outerwear)
3. Toiletries & personal care (full list including quantities)
4. Activity-specific gear (hiking boots, swimsuit, formal wear, etc.)
5. Space-saving techniques and rolling tips
6. Restricted items to check before packing (destination-specific)
7. "Just in case" emergency items
8. Luggage weight tips for ${luggage}

Organize by category with checkboxes. Consider the weather and activities carefully.`;

    const { default: OpenAI } = await import('openai');
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 1500,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
