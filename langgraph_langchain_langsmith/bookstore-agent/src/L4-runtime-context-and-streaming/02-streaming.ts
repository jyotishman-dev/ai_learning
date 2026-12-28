import { createAgent } from "langchain"
import { getOrder } from "../L2-tools-and-agent/02-agent"
import { openAiModel } from "../lib/genai"
import z from "zod"



const Context = z.object({
  userId: z.string(),
})

const agent = createAgent({
  model : openAiModel,
  tools: [getOrder],
  contextSchema: Context,
})

const stream = await agent.stream(
  {
    messages: [
      {
        role: 'user',
        content: 'Where is order BOOK-2048?',
      },
    ],
  },
  
  {
 
    context:{
        userId: "user-42"
    },
    streamMode :"messages"
  },
)


for await (const [messageChunk, metadata] of stream) {
    if (messageChunk.content) {
        const content = messageChunk.content;

        if (typeof content === "string") {
            process.stdout.write(content);
        }
    }
}


await stream.output
