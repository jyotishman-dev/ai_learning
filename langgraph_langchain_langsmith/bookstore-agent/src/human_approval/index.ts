
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain"

import { z } from "zod";
import { MemorySaver } from "@langchain/langgraph"
import { openAiModel } from "../lib/genai"
import { getOrder } from "../langchain_agent"




export const issueRefund = tool(
  async ({ orderId, refund_type }) => {

    if (orderId === "BOOK-3248") {
      return {
        orderId,
        refund_type,
        mode_of_payment: "UPI",
        status: "REFUND INITIATED",
      };
    }

    return {
      orderId,
      status: "NOT FOUND",
    };
  },
  {
    name: "IssueRefund",

    description: "Issue a refund for a customer's order",

    schema: z.object({
      orderId: z.string().describe("Customer's order ID"),

      refund_type: z.enum([
        "FULL",
        "PARTIAL"
      ]).describe("Type of refund requested"),
    }),
  }
);


const agent = createAgent({
    model: openAiModel,
    tools : [getOrder,issueRefund],
    middleware:[
        humanInTheLoopMiddleware({
            interruptOn:{
                getOrder : false,
                issueRefund : {
                    allowedDecisions :['approve','edit', 'reject']
                }
            }
        })
    ],
    checkpointer : new MemorySaver()
})
