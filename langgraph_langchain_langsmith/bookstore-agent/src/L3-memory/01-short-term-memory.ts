import { MemorySaver } from "@langchain/langgraph";
import { createAgent } from "langchain";
import { openAiModel } from "../lib/genai";
import { getOrder } from "../L2-tools-and-agent/02-agent";


const checkpointer = new MemorySaver();


const agent = createAgent({
    model: openAiModel,
    tools :[getOrder],
    checkpointer
})


const config = {
  configurable: {
    thread_id: 'support-42',
  },
}


await agent.invoke(
  {
    messages: [
      {
        role: 'user',
        content: 'My order is BOOK-2048',
      },
    ],
  },
  config,
)

const result = await agent.invoke(
  {
    messages: [
      {
        role: 'user',
        content: 'When will it arrive?',
      },
    ],
  },
  config,
)

console.log(result.messages.at(-1)?.text)