import { createAgent } from "langchain";
import z from "zod";
import { openAiModel } from "../lib/genai";
import { getOrder } from "../langchain_agent";


const Context = z.object({
    userId :z.string(),

})

const agent = createAgent({
    model: openAiModel,
    tools:[getOrder],
    contextSchema:Context
})


await agent.invoke({
    messages:[
        {role:'user',
          content :'Show my latest Order'  
        }
    ],
},
{
    context :{
        userId:'user-42'
    }
}
)