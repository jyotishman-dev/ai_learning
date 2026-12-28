import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import { z } from "zod";
import { Command, MemorySaver } from "@langchain/langgraph";
import { openAiModel } from "../lib/genai";
import { getOrder } from "../L2-tools-and-agent/02-agent";

export const issueRefund = tool(
  async ({ orderId }) => {
    if (orderId === "BOOK-2048") {
      return {
        orderId,
        answer: "BOOK-2048 has been delivered.",
        orderFound: true,
        needsHuman: true,
        status: "REFUND INITIATED",
        mode_of_payment: "UPI",
      };
    }

    return {
      orderId,
      status: "NOT FOUND",
    };
  },
  {
    name: "IssueRefund",
    description: "Issue a refund for a customer's order after verifying the order.",
    schema: z.object({
      orderId: z.string().describe("Customer's order ID"),
    }),
  }
);

const agent = createAgent({
  model: openAiModel,
  tools: [getOrder, issueRefund],
  middleware: [
    humanInTheLoopMiddleware({
      interruptOn: {
        getOrder: false,
        IssueRefund: {
          allowedDecisions: ["approve", "edit", "reject"],
        },
      },
    }),
  ],
  checkpointer: new MemorySaver(),
});

const config = {
  configurable: {
    thread_id: "refund_session_1",
  },
};

// STEP 1: Invoke agent
const response = await agent.invoke(
  {
    messages: [
      {
        role: "user",
        content: "I want a refund for my order BOOK-2048",
      },
    ],
  },
  config
);

// STEP 2: Check for human approval
if ((response.__interrupt__?.length ?? 0) > 0) {
  console.log("Human approval required!");

  console.log(response.__interrupt__);

  // STEP 3: Resume after human approval
  const result = await agent.invoke(
    new Command({
      resume: {
        decisions: [
          {
            type: "approve",
          },
        ],
      },
    }),
    config
  );

  console.log("Final response:", result.messages.at(-1));
} else {
  console.log("No human approval required.");
  console.log("Agent response:", response.messages.at(-1));
}