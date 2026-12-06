FROM node:26.13.1-bookworm
ENV NG_CLI_ANALYTICS=false
RUN npm install --global npm@11.20.0 @angular/cli@22.3.0 && npm cache clean --force
RUN install -d -o node -g node /home/node/frontend
WORKDIR /home/node/frontend
USER node
CMD ["sleep", "infinity"]
