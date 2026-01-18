FROM public.ecr.aws/docker/library/node:16.13.2-stretch-slim

COPY --from=public.ecr.aws/awsguru/aws-lambda-adapter:0.9.1 /lambda-adapter /opt/extensions/lambda-adapter
WORKDIR /var/task

COPY package*.json ./
RUN npm install

COPY tsconfig.json ./
COPY src/ ./src
RUN npx tsc  # compile TypeScript to dist/

CMD ["node", "dist/index.js"]
