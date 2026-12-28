import { createAgent, tool } from "langchain";
import z from "zod";
import { openAiModel } from "../lib/genai";


export const getOrder = tool(
    async ({orderId})=>{
        if (orderId ==='BOOK-2048'){
            return {
                orderId,
                status : "Shipped",
                expectedDelivery :"19 Sep"
            }
        }

        return {
            orderId,
            status:"NOT found"
        }


    },

    {
        name :"get_order",
        description:"Get the current  status of BookStore order",
        schema :z.object({
            orderId : z.string().describe("The orderId , such as BOOK-20478")
        }),

    },

)

const SupportAnswer = z.object({
  answer: z.string(),
  orderFound: z.boolean(),
  needsHuman: z.boolean(),
})

const agent = createAgent({
    model: openAiModel,
    tools:[getOrder],
    responseFormat : SupportAnswer,
    systemPrompt:
    `You help customers with bookstore orders.
Use the order tool when an order ID is available.
Never invent an order status.
Keep answers short.`.trim()
})


const result = await agent.invoke({
    messages :[
        {
        role:'user',
        content :'Where is BOOK-2048'
        }
    ]
})


console.log(result.messages.at(-1)?.text)