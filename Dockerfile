FROM node:8

RUN apt-get update && apt-get install -y \
    ruby-full

RUN gem install bundler

ENV workdir /srv/www/

ADD . ${workdir}
WORKDIR ${workdir}

RUN echo '2.3.0' > .ruby-version

RUN npm install -g grunt-cli

RUN bundle install
RUN npm install

CMD ['bash']