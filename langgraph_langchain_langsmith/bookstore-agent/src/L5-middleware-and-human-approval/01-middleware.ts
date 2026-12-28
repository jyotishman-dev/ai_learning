import {createAgent, summarizationMiddleware, toolRetryMiddleware} from 'langchain'
import { openAiModel } from '../lib/genai'
import { getOrder } from '../L2-tools-and-agent/02-agent'


const agent = createAgent({
model : openAiModel,
tools :[getOrder],
middleware :[
    toolRetryMiddleware({
        maxRetries : 2
    }),

    summarizationMiddleware({
        model :openAiModel,
        trigger:{
            tokens : 4000
        },
        keep:{
            messages : 20
        }
    })
]
})