import Koa from 'koa';
import {bodyParser} from "@koa/bodyparser";
import dotenv from "dotenv";
import {imageRouter} from "./routes/imageRouter.js";

dotenv.config();

const app = new Koa()
app.use(bodyParser())

// logger
app.use(async (ctx, next) => {
    // TODO impl

    await next()
})

// app wrapper
app.use(async (ctx, next) => {
    try {
        ctx.state.response = {}

        console.log("app wrapper - proceeding...")
        await next()

        console.log("app wrapper - returned with no error", ctx.state.response)
        ctx.status = ctx.state.response.status || 200
        ctx.message = ctx.state.response.message || undefined
        ctx.body = ctx.state.response.body

        console.log(`app wrapper - no error, exiting app...`, ctx.status)
    } catch (err) {
        console.log("app wrapper - an error occurred", ctx.status)
        console.log(err)

        ctx.status = err.statusCode || 500;
        ctx.message = err.message;
        ctx.body = {
            status: ctx.status,
            message: ctx.message,
        }
    }
})


// authorisation
app.use(async (ctx, next) => {
    // TODO auth on all except GET
    await next();
})

app.use(imageRouter.routes())

app.listen(3001)

console.log("json")
console.log()