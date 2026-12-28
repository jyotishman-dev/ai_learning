import { InMemoryStore } from "@langchain/langgraph";
import { openAiModel } from "../lib/genai";
import { createAgent } from "langchain";
import { getOrder } from "../L2-tools-and-agent/02-agent";



const store =new InMemoryStore();


await store.put(
    ['users', 'user-42'],
    'preferences',
    {
        answerLength :'short',
        language :"English"
    }
)



const preferences = await store.get(
    ['users','user-42'],
    'preferences'
)


console.log(preferences?.value)


const agent = createAgent({
    model: openAiModel,
    tools:[getOrder],
    store
})


const response = await agent.invoke({
    messages:[
        'human' ,":where is my order of my book  and what is in store"
    ]
})

console.log(response.messages.at(-1)?.text)