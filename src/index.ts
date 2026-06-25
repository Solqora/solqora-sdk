export interface SolqoraConfig {
  apiKey: string;
  baseURL?: string;
}

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface ChatCompletionRequest {
  model: string;
  messages: ChatMessage[];
  stream?: boolean;
  max_tokens?: number;
  temperature?: number;
}

export interface ChatCompletionResponse {
  id: string;
  object: "chat.completion";
  model: string;
  choices: {
    index: number;
    message: ChatMessage;
    finish_reason: string;
  }[];
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export class Solqora {
  private apiKey: string;
  private baseURL: string;

  constructor(config: SolqoraConfig) {
    this.apiKey = config.apiKey;
    this.baseURL = config.baseURL || "https://api.solqora.ai/v1";
  }

  chat = {
    completions: {
      create: async (req: ChatCompletionRequest): Promise<ChatCompletionResponse> => {
        const res = await fetch(`${this.baseURL}/chat/completions`, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${this.apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(req),
        });

        if (!res.ok) {
          throw new Error(`Solqora API error: ${res.status} ${await res.text()}`);
        }

        return res.json();
      },
    },
  };
}
