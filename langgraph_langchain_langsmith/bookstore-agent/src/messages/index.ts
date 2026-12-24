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


console.log(response.text)