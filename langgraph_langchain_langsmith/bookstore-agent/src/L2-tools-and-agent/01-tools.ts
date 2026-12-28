import { tool } from "langchain";
import z from "zod";



const getOrder = tool(
    async({orderId})=>{
        const orders = {
            'BOOK-2048': {
                status : 'shipped',
                expectedDelivery :'September 29'
            }
        }
        // to be notes the keyof typeof use ??? quite confusing
      return orders[orderId as keyof typeof orders]?? {
        status : 'not found'
      }

    },


    {
        name :'get-order',
        description:'Get the current status of a bookstore order',
        schema : z.object({
            orderId : z.string().describe("The order Id . Such as BOOK-2048")
        })
    }



  
)


const  response = await getOrder.invoke({
    orderId:"BOOK-2048"
})

console.log(response)
