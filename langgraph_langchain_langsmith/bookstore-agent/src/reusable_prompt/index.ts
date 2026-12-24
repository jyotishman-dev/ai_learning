import { ChatPromptTemplate } from "@langchain/core/prompts";
import { openAiModel } from "../lib/genai";


const prompt = ChatPromptTemplate.fromMessages([
    ['system' , 'You teach programing in one for smart engineer and in smart and tough way '],
    ['user', 'explain  {topic}  with one example']
])


const chain = prompt.pipe(openAiModel)


const response = await chain.invoke({
    topic :"Rust Enums"
})


console.log(response.text)

console.log(response.text)