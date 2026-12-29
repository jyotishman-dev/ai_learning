
import { END, START, StateGraph , StateSchema, type GraphNode } from "@langchain/langgraph"
import z from "zod"


const SupportState = new StateSchema({
    message: z.string(),
    normalizedMessage : z.string().optional(),
    reply : z.string().optional()
})




const normalize : GraphNode<typeof SupportState> = state =>{
    return {
        normalizedMessage : state.message.trim().toLowerCase(),
        
    }
}


const answer : GraphNode<typeof SupportState> =state =>{
    return {
        reply:`You wrote : ${state.normalizedMessage}`
    }
}


const graph = new StateGraph(SupportState)
    .addNode('normalize', normalize)
    .addNode('answer', answer)
    .addEdge(START , 'normalize')
    .addEdge('normalize', 'answer')
    .addEdge('answer', END)
    .compile()


const result = await graph.invoke({
    message : "where is my order?"
})


console.log(result.reply)