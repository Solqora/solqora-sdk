# Solqora SDK

TypeScript client for Solqora API. Drop-in replacement for OpenAI SDK.

## Install

```bash
npm install solqora-sdk
```

## Usage

```typescript
import { Solqora } from "solqora-sdk";

const client = new Solqora({
  apiKey: "qora..."
});

const response = await client.chat.completions.create({
  model: "deepseek-chat",
  messages: [{ role: "user", content: "Hello" }],
});

console.log(response.choices[0].message.content);
```

Same API surface as `openai` package. Change the import and `baseURL`, everything else stays the same.

## Streaming

```typescript
const stream = await client.chat.completions.create({
  model: "claude-sonnet-4-20250514",
  messages: [{ role: "user", content: "Write a haiku" }],
  stream: true,
});

for await (const chunk of stream) {
  process.stdout.write(chunk.choices[0]?.delta?.content || "");
}
```

## API

```typescript
class Solqora {
  constructor(config: { apiKey: string; baseURL?: string })
  
  chat.completions.create(req: {
    model: string
    messages: { role: "system" | "user" | "assistant"; content: string }[]
    stream?: boolean
    max_tokens?: number
    temperature?: number
  }): Promise<ChatCompletionResponse>
}
```

## License

MIT
