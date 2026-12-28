import { configDotenv } from "dotenv";
import {HumanMessage, SystemMessage} from "langchain"
import { model, openAiModel } from "../lib/genai";


// system for instruction.
// user for user input 
// assistant for a prev model response
// tool for the result of a tool call


configDotenv();


const response = await openAiModel.invoke([
    new SystemMessage("You teach Typescript using simple language"),
    new HumanMessage("What is generic type?")
])


const plainObjectResponse = await openAiModel.invoke([
    {role :'system' , content :"You teach TypeScript using simple language."},
    {role :"user", content : "What is union type"}

])


// console.log(plainObjectResponse.text)

// console.log(response.text)



const responseBlock = await model.invoke('Explain TypeScript interfaces')

for (const block of response.contentBlocks) {
  if (block.type === 'text') {
    console.log(block.text)
  }
}
