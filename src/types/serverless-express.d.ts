declare module "@vendia/serverless-express" {
  import { Express } from "express";

  interface Options {
    app: Express;
    binaryMimeTypes?: string[];
  }

  export default function serverlessExpress(options: Options): any;
}
