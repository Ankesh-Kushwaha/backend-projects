import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import { init} from "@heyputer/puter.js/src/init.cjs"

const puter = init(process.env.PUTER_AUTH_TOKEN);

const app = express();

async function chat() {
  try {
      await  puter.ai.chat(
            "Explain quantum computing in a witty and engaging way.",
            {model: 'x-ai/grok-4.3'}
        ).then(response => {
          //puter.print(response.message.content);
          console.log(response.message.content);
        });  
  }
  catch (err) {
    console.log(err);
  }
}

chat();



app.listen(3000, () => {
  console.log("server is running on port:3000");
})