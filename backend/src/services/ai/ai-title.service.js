import { ChatGroq } from "@langchain/groq";
import { env } from "../../config/env.js";
import { AIMessage, SystemMessage, HumanMessage } from "langchain";
import * as z from "zod"

const model = new ChatGroq({
  model: "qwen/qwen3.8-27b",
  apiKey: env.GROQ_API_KEY,
});

const structuredModel = model.withStructuredOutput(z.object({
    title: z.string().min(1).max(40).describe("The title of the conversation on the basis of the user's message")
}))

/**
 * @function generateTitle
 * @param {string} message - The user's message to generate a title for
 * @returns {Promise<{title: string}>} - The generated title
 */

export async function generateTitle(message) {

    const systemMessage = new SystemMessage(`
        You are a helpful assistant that generates a title for a conversation based on the user's message. The title should be concise, relevant, and capture the essence of the conversation. It should be in English and no more than 40 characters long.
        ## Follow these guildelines:
        - The title should be concise and relevant to the user's message.
        - The title should be in English and no more than 40 characters long.
        - The title should be unique and not generic like "Conversation" or "Chat".
        - Focus on the main topic or theme of the user's message when generating the title.
        `);
    
    const humanMessage = new HumanMessage(message);
    
    const response = await structuredModel.invoke([systemMessage, humanMessage]);

    return response;
}