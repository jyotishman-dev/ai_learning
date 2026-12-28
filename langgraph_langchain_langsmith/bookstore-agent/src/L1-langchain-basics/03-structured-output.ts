import z from "zod";
import { openAiModel } from "../lib/genai";




const Lesson = z.object({
    title : z.string(),
    summary : z.string(),
    prerequisites: z.array(z.string() || z.number()),
})


const structuredModel = openAiModel.withStructuredOutput(Lesson);

const lesson = await structuredModel.invoke(
    'Plan a beginner lesson about javascript promises '
)


console.log(lesson)