import Router from "@koa/router";
import dotenv from "dotenv";
import {getSignedUrl} from "@aws-sdk/s3-request-presigner";
import {S3Client} from "../s3.js";
import {GetObjectCommand, PutObjectCommand, S3} from "@aws-sdk/client-s3";
import * as fs from "node:fs";


dotenv.config();

export {
    imageRouter
}

const imageRouter = new Router({
    prefix: "/images",
});

imageRouter.get("/:file", async ctx => {
    console.log("GET file");

    const {file} = ctx.request.params;

    let getCommand = new GetObjectCommand({
        Bucket: process.env.S3_BUCKET_NAME,
        Key: file
    })

    let response = await S3Client.send(getCommand)

    // const bytes = await response.Body.transformToByteArray()
    //
    // const buffer = Buffer.from(bytes)
    //
    // fs.writeFileSync("image.png", buffer)

    ctx.state.response.status = 200
    ctx.state.response.body = response.Body
})


imageRouter.delete("/", async ctx => {

})